import { customElement, state } from "lit/decorators.js";
import repoMeta from "virtual:ha-repo-meta";
import { HaPanelBase, haChartStyles, type HaRepoMeta } from "@faserf/ha-ui";
import type { StationDiagnostic } from "./data";
import { dbPanelStyles } from "./styles";
import { renderCustomView } from "./views/custom-view";
import { renderHomeView } from "./views/home-view";

@customElement("db-infoscreen-panel")
export class HaIntegrationPanel extends HaPanelBase {
  static styles = [...HaPanelBase.baseStyles, haChartStyles, dbPanelStyles];

  @state() private _station = "all";
  @state() private _filter = "all";
  @state() private _query = "";
  @state() private _offsetValue = "00:00";
  @state() private _actionBusy = false;

  protected get repoMeta(): HaRepoMeta {
    return repoMeta;
  }

  protected renderHomeSection() {
    return renderHomeView(this.hass, repoMeta, this._overview, this.getOverviewCallbacks());
  }

  protected renderCustomSection() {
    return renderCustomView(
      this.hass,
      repoMeta,
      {
        station: this._station,
        filter: this._filter,
        query: this._query,
        offsetValue: this._offsetValue,
        busy: this._actionBusy,
      },
      {
        onStationChange: (station) => {
          this._station = station;
        },
        onFilterChange: (filter) => {
          this._filter = filter;
        },
        onQueryChange: (query) => {
          this._query = query;
        },
        onOffsetChange: (value) => {
          this._offsetValue = value;
        },
        onRefresh: () => void this._refreshDepartures(),
        onTogglePause: (station) => void this._togglePause(station),
        onApplyOffset: (station) => void this._applyOffset(station),
      },
    );
  }

  private async _callDbService(service: string, data?: Record<string, unknown>): Promise<void> {
    if (!this.hass?.callService) return;
    this._actionBusy = true;
    try {
      await this.hass.callService("db_infoscreen", service, data ?? {});
    } catch (err) {
      console.warn(`[db-infoscreen] service ${service} failed`, err);
    } finally {
      this._actionBusy = false;
    }
  }

  private async _refreshDepartures(): Promise<void> {
    await this._callDbService("refresh_departures");
  }

  private async _togglePause(station: StationDiagnostic): Promise<void> {
    await this._callDbService("set_paused", {
      paused: !station.paused,
      station: station.station,
    });
  }

  private async _applyOffset(station: string): Promise<void> {
    const payload: Record<string, unknown> = { offset: this._offsetValue.trim() || "00:00" };
    if (station && station !== "all") payload.station = station;
    await this._callDbService("set_offset", payload);
  }
}
