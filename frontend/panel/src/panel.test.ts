import { describe, expect, it } from "vitest";
import { resolveInitialPanelRoute, type OverviewHassApi } from "@faserf/ha-ui";
import {
  classifyLine,
  computeDepartureKpis,
  extractStationsAndDepartures,
  filterDepartures,
} from "./data";

describe("ha-db_infoscreen", () => {
  it("resolves initial panel route", () => {
    expect(resolveInitialPanelRoute({ startTab: "overview" }, "")).toEqual({
      tab: "overview",
      sysTab: "config",
    });
  });

  it("classifies rail line categories", () => {
    expect(classifyLine("ICE 123")).toBe("ice");
    expect(classifyLine("RE 7")).toBe("re");
    expect(classifyLine("S1")).toBe("sbahn");
    expect(classifyLine("Bus 42")).toBe("other");
  });

  it("extracts stations, computes KPIs, and filters departures", () => {
    const mockHass = {
      states: {
        "sensor.berlin_hbf": {
          entity_id: "sensor.berlin_hbf",
          state: "12:00",
          last_updated: "2026-12-24T12:00:00Z",
          attributes: {
            station: "Berlin Hbf",
            offset: "00:05",
            paused: false,
            next_departures: [
              { train: "ICE 504", destination: "München Hbf", platform: "4", departure_current: "12:05", delay: 0, route: ["Leipzig Hbf"] },
              { train: "RE 1", destination: "Frankfurt (Oder)", platform: "12", departure_current: "12:12", delay: 10 },
              { train: "S3", destination: "Erkner", platform: "15", departure_current: "12:15", is_cancelled: true },
            ],
          },
        },
      },
    } as unknown as OverviewHassApi;

    const { stations, departures } = extractStationsAndDepartures(mockHass);
    expect(stations).toHaveLength(1);
    expect(departures).toHaveLength(3);

    const kpis = computeDepartureKpis(stations, departures);
    expect(kpis.totalStations).toBe(1);
    expect(kpis.cancelledCount).toBe(1);
    expect(kpis.onTimeRate).toBeCloseTo(50, 0);
    expect(kpis.avgDelay).toBeCloseTo(5, 0);

    expect(filterDepartures(departures, { station: "all", filter: "delayed", query: "" })).toHaveLength(1);
    expect(filterDepartures(departures, { station: "all", filter: "cancelled", query: "" })).toHaveLength(1);
    expect(filterDepartures(departures, { station: "all", filter: "all", query: "münchen" })).toHaveLength(1);
  });
});
