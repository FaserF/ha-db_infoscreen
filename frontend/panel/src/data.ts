import type { HaStateObj, OverviewHassApi } from "@faserf/ha-ui";

export interface DepartureEntry {
  station: string;
  entityId: string;
  line: string;
  destination: string;
  via: string;
  platform: string;
  scheduledTime: string;
  delay: number;
  cancelled: boolean;
  category: "ice" | "re" | "sbahn" | "other";
}

export interface StationDiagnostic {
  entityId: string;
  station: string;
  state: string;
  departuresCount: number;
  onTimePct: number;
  offset: string;
  paused: boolean;
  lastUpdated: string;
}

export interface DepartureKpis {
  totalStations: number;
  totalDepartures: number;
  onTimeRate: number;
  avgDelay: number;
  cancelledCount: number;
  maxDelay: number;
  delaySeries: number[];
  delayBuckets: {
    onTime: number;
    minor: number;
    major: number;
    cancelled: number;
  };
}

export function classifyLine(line: string): "ice" | "re" | "sbahn" | "other" {
  const upper = line.trim().toUpperCase();
  if (upper.startsWith("ICE") || upper.startsWith("IC") || upper.startsWith("EC") || upper.startsWith("TGV") || upper.startsWith("RJ")) {
    return "ice";
  }
  if (upper.startsWith("RE") || upper.startsWith("RB") || upper.startsWith("MEX") || upper.startsWith("IRE")) {
    return "re";
  }
  if (upper.startsWith("S")) {
    return "sbahn";
  }
  return "other";
}

function parseDelay(raw: unknown): number {
  const num = typeof raw === "number" ? raw : Number.parseInt(String(raw ?? "0"), 10);
  return Number.isFinite(num) && num > 0 ? num : 0;
}

function parseVia(route: unknown): string {
  if (!Array.isArray(route)) return "";
  return route
    .slice(0, 3)
    .map((stop) => {
      if (typeof stop === "string") return stop;
      if (stop && typeof stop === "object" && "name" in stop) return String((stop as { name?: unknown }).name ?? "");
      return "";
    })
    .filter(Boolean)
    .join(" · ");
}

export function extractStationsAndDepartures(hass: OverviewHassApi | undefined): {
  stations: StationDiagnostic[];
  departures: DepartureEntry[];
} {
  const states = hass?.states ?? {};
  const stations: StationDiagnostic[] = [];
  const departures: DepartureEntry[] = [];

  for (const [entityId, rawObj] of Object.entries(states)) {
    if (!entityId.startsWith("sensor.")) continue;
    const st = rawObj as HaStateObj;
    const attrs = (st.attributes ?? {}) as Record<string, unknown>;
    const nextDeps = attrs.next_departures;
    if (!Array.isArray(nextDeps) && typeof attrs.station !== "string") continue;

    const stationName = String(attrs.station || attrs.friendly_name || entityId);
    const list = Array.isArray(nextDeps) ? nextDeps : [];
    let onTimeForStation = 0;

    for (const item of list) {
      if (!item || typeof item !== "object") continue;
      const d = item as Record<string, unknown>;
      const line = String(d.train ?? d.line ?? "—");
      const delay = parseDelay(d.delay);
      const cancelled = Boolean(d.is_cancelled ?? d.isCancelled);
      if (!cancelled && delay < 5) onTimeForStation += 1;

      departures.push({
        station: stationName,
        entityId,
        line,
        destination: String(d.destination ?? "—"),
        via: parseVia(d.route),
        platform: String(d.platform ?? "—"),
        scheduledTime: String(d.departure_current ?? d.scheduledDeparture ?? d.time ?? "—"),
        delay,
        cancelled,
        category: classifyLine(line),
      });
    }

    stations.push({
      entityId,
      station: stationName,
      state: String(st.state ?? "unknown"),
      departuresCount: list.length,
      onTimePct: list.length > 0 ? Math.round((onTimeForStation / list.length) * 100) : 100,
      offset: String(attrs.offset ?? "00:00"),
      paused: Boolean(attrs.paused),
      lastUpdated: String(st.last_updated ?? ""),
    });
  }

  stations.sort((a, b) => a.station.localeCompare(b.station));
  return { stations, departures };
}

export function computeDepartureKpis(stations: StationDiagnostic[], departures: DepartureEntry[]): DepartureKpis {
  const totalDepartures = departures.length;
  const active = departures.filter((d) => !d.cancelled);
  const cancelledCount = totalDepartures - active.length;
  const onTimeCount = active.filter((d) => d.delay < 5).length;
  const onTimeRate = active.length > 0 ? (onTimeCount / active.length) * 100 : 100;
  const avgDelay = active.length > 0 ? active.reduce((acc, d) => acc + d.delay, 0) / active.length : 0;
  const maxDelay = active.reduce((acc, d) => Math.max(acc, d.delay), 0);

  let onTime = 0;
  let minor = 0;
  let major = 0;
  for (const d of active) {
    if (d.delay < 5) onTime += 1;
    else if (d.delay < 15) minor += 1;
    else major += 1;
  }

  return {
    totalStations: stations.length,
    totalDepartures,
    onTimeRate,
    avgDelay,
    cancelledCount,
    maxDelay,
    delaySeries: departures.slice(0, 16).map((d) => (d.cancelled ? 30 : d.delay)),
    delayBuckets: { onTime, minor, major, cancelled: cancelledCount },
  };
}

export function filterDepartures(
  departures: DepartureEntry[],
  opts: { station: string; filter: string; query: string },
): DepartureEntry[] {
  const q = opts.query.trim().toLowerCase();
  return departures.filter((d) => {
    if (opts.station && opts.station !== "all" && d.station !== opts.station) return false;
    if (opts.filter === "delayed" && (d.cancelled || d.delay < 5)) return false;
    if (opts.filter === "cancelled" && !d.cancelled) return false;
    if (opts.filter === "ice" && d.category !== "ice") return false;
    if (q) {
      const hay = `${d.line} ${d.destination} ${d.station} ${d.platform} ${d.via}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}
