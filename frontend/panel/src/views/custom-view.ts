import { html, nothing, type TemplateResult } from "lit";
import {
  fmtNumber,
  fmtPercent,
  fmtRelative,
  fmtValue,
  renderAsyncView,
  renderBarComparison,
  renderHeroCard,
  renderSearchFilterBar,
  renderSegmentedControl,
  renderSparklineSvg,
  renderStatusPill,
  type HaRepoMeta,
  type OverviewHassApi,
} from "@faserf/ha-ui";
import {
  computeDepartureKpis,
  extractStationsAndDepartures,
  filterDepartures,
  type DepartureEntry,
  type StationDiagnostic,
} from "../data";

export interface CustomViewState {
  station: string;
  filter: string;
  query: string;
  offsetValue: string;
  busy: boolean;
}

export interface CustomViewCallbacks {
  onStationChange: (station: string) => void;
  onFilterChange: (filter: string) => void;
  onQueryChange: (query: string) => void;
  onOffsetChange: (value: string) => void;
  onRefresh: () => void;
  onTogglePause: (station: StationDiagnostic) => void;
  onApplyOffset: (station: string) => void;
}

function renderDepartureRow(dep: DepartureEntry): TemplateResult {
  const delayClass = dep.cancelled || dep.delay >= 15 ? "err" : dep.delay >= 5 ? "warn" : "ok";
  const delayText = dep.cancelled
    ? "CANCELLED"
    : dep.delay > 0
      ? `+${fmtNumber(dep.delay)}m`
      : "On time";

  return html`
    <tr class="${dep.cancelled ? "cancelled" : ""}">
      <td><span class="db-line-badge ${dep.category}">${fmtValue(dep.line)}</span></td>
      <td>
        <span class="db-dest">${fmtValue(dep.destination)}</span>
        ${dep.via ? html`<span class="db-via">via ${dep.via}</span>` : nothing}
      </td>
      <td><span class="db-platform">${fmtValue(dep.platform)}</span></td>
      <td class="right">
        <span class="db-time">${fmtValue(dep.scheduledTime)}</span>
        <span class="db-delay ${delayClass}">${delayText}</span>
      </td>
    </tr>
  `;
}

export function renderCustomView(
  hass: OverviewHassApi | undefined,
  meta: HaRepoMeta,
  state: CustomViewState,
  callbacks: CustomViewCallbacks,
): TemplateResult {
  const { stations, departures } = extractStationsAndDepartures(hass);
  const kpis = computeDepartureKpis(stations, departures);
  const filtered = filterDepartures(departures, state);
  const activeStationObj = stations.find((s) => s.station === state.station);

  const onTimeTone = kpis.onTimeRate >= 85 ? "pos" : kpis.onTimeRate >= 65 ? "warn" : "neg";
  const statusLabel = kpis.totalStations === 0 ? "No stations" : kpis.onTimeRate >= 85 ? "Stable" : "Disrupted";

  return html`
    <div class="ha-tab-enter db-stack">
      ${renderHeroCard({
        eyebrow: `${meta.domain} · live departure board`,
        value: `${fmtPercent(kpis.onTimeRate / 100, { maximumFractionDigits: 0 })} On-Time`,
        subtitle: `${fmtNumber(kpis.totalStations)} station(s) · ${fmtNumber(kpis.totalDepartures)} tracked departure(s) · avg delay ${fmtNumber(kpis.avgDelay, { maximumFractionDigits: 1 })} min`,
        badge: renderStatusPill(statusLabel, onTimeTone),
      })}

      <div class="db-kpi-grid">
        <div class="db-kpi-card">
          <span class="db-kpi-label">Stations</span>
          <span class="db-kpi-value">${fmtNumber(kpis.totalStations)}</span>
          <span class="db-kpi-sub">${fmtNumber(stations.filter((s) => s.paused).length)} paused</span>
        </div>
        <div class="db-kpi-card">
          <span class="db-kpi-label">Departures</span>
          <span class="db-kpi-value">${fmtNumber(kpis.totalDepartures)}</span>
          <span class="db-kpi-sub">${fmtNumber(filtered.length)} visible</span>
        </div>
        <div class="db-kpi-card">
          <span class="db-kpi-label">Avg Delay</span>
          <span class="db-kpi-value ${kpis.avgDelay >= 10 ? "err" : kpis.avgDelay >= 4 ? "warn" : "ok"}">
            ${fmtNumber(kpis.avgDelay, { maximumFractionDigits: 1 })}m
          </span>
          <span class="db-kpi-sub">max +${fmtNumber(kpis.maxDelay)}m</span>
        </div>
        <div class="db-kpi-card">
          <span class="db-kpi-label">Cancelled</span>
          <span class="db-kpi-value ${kpis.cancelledCount > 0 ? "err" : "ok"}">
            ${fmtNumber(kpis.cancelledCount)}
          </span>
          <span class="db-kpi-sub">${fmtNumber(kpis.delayBuckets.major)} major delay</span>
        </div>
      </div>

      <div class="db-grid-two">
        <div class="ha-glass-card db-chart-box">
          <h3 class="db-section-title">Delay Distribution</h3>
          ${renderBarComparison([
            { label: "On time (<5m)", value: kpis.delayBuckets.onTime, displayValue: fmtNumber(kpis.delayBuckets.onTime), color: "var(--pos)" },
            { label: "Minor (5–14m)", value: kpis.delayBuckets.minor, displayValue: fmtNumber(kpis.delayBuckets.minor), color: "var(--warn)" },
            { label: "Major (15m+)", value: kpis.delayBuckets.major, displayValue: fmtNumber(kpis.delayBuckets.major), color: "var(--neg)" },
            { label: "Cancelled", value: kpis.delayBuckets.cancelled, displayValue: fmtNumber(kpis.delayBuckets.cancelled), color: "var(--muted)" },
          ])}
        </div>
        <div class="ha-glass-card db-chart-box">
          <h3 class="db-section-title">Upcoming Delay Trend (min)</h3>
          <div class="db-spark-wrap">
            ${renderSparklineSvg(kpis.delaySeries.length >= 2 ? kpis.delaySeries : [0, 0], {
              width: 320,
              height: 76,
              color: kpis.avgDelay >= 5 ? "var(--warn)" : "var(--accent)",
              label: "Delay trend across upcoming departures",
            })}
          </div>
          <div class="db-toolbar">
            <div class="db-actions">
              <button type="button" class="db-btn primary" ?disabled=${state.busy} @click=${callbacks.onRefresh}>
                Refresh All
              </button>
              <input
                type="text"
                class="db-input db-input-offset"
                .value=${state.offsetValue}
                placeholder="00:00"
                aria-label="Departure time offset HH:MM"
                @input=${(ev: Event) => callbacks.onOffsetChange((ev.target as HTMLInputElement).value)}
              />
              <button
                type="button"
                class="db-btn"
                ?disabled=${state.busy}
                @click=${() => callbacks.onApplyOffset(state.station)}
              >
                Set Offset
              </button>
            </div>
            ${activeStationObj
              ? html`
                  <button
                    type="button"
                    class="db-btn"
                    ?disabled=${state.busy}
                    @click=${() => callbacks.onTogglePause(activeStationObj)}
                  >
                    ${activeStationObj.paused ? "Resume Station" : "Pause Station"}
                  </button>
                `
              : nothing}
          </div>
        </div>
      </div>

      <div class="ha-glass-card db-stack">
        <div class="db-toolbar">
          <h3 class="db-section-title">Live Departure Board</h3>
          <div class="db-actions">
            <select
              class="db-select"
              aria-label="Filter by station"
              .value=${state.station}
              @change=${(ev: Event) => callbacks.onStationChange((ev.target as HTMLSelectElement).value)}
            >
              <option value="all">All stations (${fmtNumber(stations.length)})</option>
              ${stations.map((s) => html`<option value=${s.station}>${s.station}</option>`)}
            </select>
            ${renderSegmentedControl(
              [
                { id: "all", label: "All" },
                { id: "delayed", label: "Delayed" },
                { id: "ice", label: "Long-dist" },
                { id: "cancelled", label: "Cancelled" },
              ],
              state.filter,
              callbacks.onFilterChange,
              "Filter departures",
            )}
          </div>
        </div>

        ${renderSearchFilterBar({
          query: state.query,
          placeholder: "Search train, destination, platform or via…",
          onQueryChange: callbacks.onQueryChange,
          countLabel: `${fmtNumber(filtered.length)} result(s)`,
        })}

        ${renderAsyncView(
          {
            loading: !hass,
            data: filtered,
          },
          {
            emptyHeading: "No matching departures",
            emptyDescription:
              stations.length === 0
                ? "Add a DB Infoscreen station in Settings to populate the live board."
                : "Try clearing the search query or switching the station/status filter.",
            renderData: (rows) => html`
              <div class="db-table-wrap">
                <table class="db-board">
                  <thead>
                    <tr>
                      <th>Line</th>
                      <th>Destination</th>
                      <th>Pl.</th>
                      <th class="right">Departure</th>
                    </tr>
                  </thead>
                  <tbody>${rows.map((dep) => renderDepartureRow(dep))}</tbody>
                </table>
              </div>
            `,
          },
        )}
      </div>

      <div class="ha-glass-card db-stack">
        <h3 class="db-section-title">Station Diagnostics</h3>
        ${renderAsyncView(
          {
            loading: !hass,
            data: stations,
          },
          {
            emptyHeading: "No station sensors found",
            emptyDescription: "Configured DB Infoscreen sensors will appear here with live telemetry.",
            renderData: (items) => html`
              <div class="db-diag-list">
                ${items.map(
                  (s) => html`
                    <div class="db-diag-item">
                      <div class="db-diag-head">
                        <span class="db-diag-name" title=${s.station}>${s.station}</span>
                        ${renderStatusPill(
                          s.paused ? "Paused" : `${fmtNumber(s.onTimePct)}%`,
                          s.paused ? "warn" : s.onTimePct >= 80 ? "pos" : "neg",
                        )}
                      </div>
                      <span class="db-diag-meta">
                        ${fmtNumber(s.departuresCount)} dep. · offset ${fmtValue(s.offset)} · ${fmtRelative(s.lastUpdated)}
                      </span>
                      <div class="db-actions">
                        <button
                          type="button"
                          class="db-btn"
                          ?disabled=${state.busy}
                          @click=${() => callbacks.onTogglePause(s)}
                        >
                          ${s.paused ? "Resume" : "Pause"}
                        </button>
                      </div>
                    </div>
                  `,
                )}
              </div>
            `,
          },
        )}
      </div>
    </div>
  `;
}
