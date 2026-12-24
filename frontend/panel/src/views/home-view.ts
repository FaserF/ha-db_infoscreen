import { html, nothing, type TemplateResult } from "lit";
import {
  fmtNumber,
  fmtPercent,
  renderAutoOverview,
  type AutoOverviewCallbacks,
  type AutoOverviewState,
  type HaRepoMeta,
  type OverviewHassApi,
} from "@faserf/ha-ui";
import { computeDepartureKpis, extractStationsAndDepartures } from "../data";

export function renderHomeView(
  hass: OverviewHassApi | undefined,
  meta: HaRepoMeta,
  state: AutoOverviewState,
  callbacks: AutoOverviewCallbacks,
): TemplateResult {
  const { stations, departures } = extractStationsAndDepartures(hass);
  const kpis = computeDepartureKpis(stations, departures);

  const summaryStrip =
    stations.length > 0
      ? html`
          <div class="db-kpi-grid">
            <div class="db-kpi-card">
              <span class="db-kpi-label">Stations</span>
              <span class="db-kpi-value">${fmtNumber(kpis.totalStations)}</span>
            </div>
            <div class="db-kpi-card">
              <span class="db-kpi-label">On-Time Rate</span>
              <span class="db-kpi-value ${kpis.onTimeRate >= 85 ? "ok" : kpis.onTimeRate >= 65 ? "warn" : "err"}">
                ${fmtPercent(kpis.onTimeRate / 100, { maximumFractionDigits: 0 })}
              </span>
            </div>
            <div class="db-kpi-card">
              <span class="db-kpi-label">Avg Delay</span>
              <span class="db-kpi-value ${kpis.avgDelay >= 5 ? "warn" : "ok"}">
                ${fmtNumber(kpis.avgDelay, { maximumFractionDigits: 1 })}m
              </span>
            </div>
            <div class="db-kpi-card">
              <span class="db-kpi-label">Cancelled</span>
              <span class="db-kpi-value ${kpis.cancelledCount > 0 ? "err" : "ok"}">
                ${fmtNumber(kpis.cancelledCount)}
              </span>
            </div>
          </div>
        `
      : nothing;

  return renderAutoOverview(hass, meta, state, callbacks, {
    beforeDevicesSlot: summaryStrip,
  });
}
