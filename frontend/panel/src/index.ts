import { LitElement, html, nothing, svg } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import repoMeta from "virtual:ha-repo-meta";
import {
  type AboutViewState,
  type AutoOverviewState,
  type ConfigHassApi,
  type ConfigViewState,
  type HaNavItem,
  type OverviewHassApi,
  extractFlowValues,
  fetchOpenGitHubIssues,
  haAboutStyles,
  haConfigStyles,
  haControlStyles,
  haOverviewStyles,
  haPanelShellStyles,
  haUiPrimitiveStyles,
  haUiTokens,
  loadIntegrationOptionsFlow,
  loadIntegrationOverviewData,
  reloadIntegrationConfigEntry,
  renderAboutView,
  renderConfigView,
  renderHaNav,
  renderHaTopBar,
  renderToast,
  resolveInitialPanelRoute,
  submitIntegrationOptionsFlow,
} from "../../shared/ha-ui";
import { renderCustomView } from "./views/custom-view";
import { renderHomeView } from "./views/home-view";

type PrimaryTab = "overview" | "custom";
type SystemSubTab = "config" | "about";

@customElement("db-infoscreen-panel")
export class HaIntegrationPanel extends LitElement {
  static styles = [
    haUiTokens,
    haPanelShellStyles,
    haUiPrimitiveStyles,
    haControlStyles,
    haOverviewStyles,
    haAboutStyles,
    haConfigStyles,
  ];

  @property({ attribute: false }) public hass?: ConfigHassApi & OverviewHassApi;
  @state() private _tab: PrimaryTab | "system" = "overview";
  @state() private _sysTab: SystemSubTab = "config";
  @state() private _preferredEntryId?: string;
  @state() private _toast = "";
  @state() private _overview: AutoOverviewState = {
    entities: [],
    devices: {},
    query: "",
    platformFilter: "all",
    expandedEntityIds: {},
  };
  @state() private _about: AboutViewState = {
    subTab: "overview",
    readmeSectionId: repoMeta.readmeSections[0]?.id ?? "overview",
  };
  @state() private _cfg: ConfigViewState = { values: {} };

  connectedCallback(): void {
    super.connectedCallback();
    const initial = resolveInitialPanelRoute(repoMeta.panelConfig);
    this._tab = initial.tab;
    this._sysTab = initial.sysTab;
    this._preferredEntryId = initial.entryId;
  }

  willUpdate(changed: Map<string, unknown>): void {
    if (changed.has("hass") && this.hass) {
      if (this._tab === "system" && this._sysTab === "config" && !this._cfg.entries && !this._cfg.loading) {
        void this._loadConfig(this._preferredEntryId);
      }
      if (!this._overview.entities.length && !this._overview.loading && !this._overview.error) {
        void this._loadOverview();
      }
    }
  }

  private async _loadOverview(): Promise<void> {
    if (!this.hass) return;
    this._overview = { ...this._overview, loading: true, error: "" };
    try {
      const patch = await loadIntegrationOverviewData(this.hass, repoMeta.domain);
      this._overview = { ...this._overview, ...patch };
    } catch (err) {
      this._overview = { ...this._overview, loading: false, error: err instanceof Error ? err.message : String(err) };
    }
  }

  private _openSystem(sub: SystemSubTab = "config", entryId?: string): void {
    this._tab = "system";
    this._sysTab = sub;
    if (sub === "config" && this.hass && (!this._cfg.entries || entryId) && !this._cfg.loading) {
      void this._loadConfig(entryId ?? this._preferredEntryId);
    }
    if (sub === "about" && this._about.subTab === "issues" && !this._about.issues && !this._about.issuesLoading) {
      void this._loadIssues();
    }
  }

  private async _loadConfig(entryId?: string): Promise<void> {
    if (!this.hass) return;
    this._cfg = { ...this._cfg, loading: true, error: "", savedMsg: "" };
    try {
      const patch = await loadIntegrationOptionsFlow(this.hass, repoMeta.domain, entryId);
      this._cfg = { ...this._cfg, ...patch };
    } catch (err) {
      this._cfg = { ...this._cfg, loading: false, error: err instanceof Error ? err.message : String(err) };
    }
  }

  private async _saveConfig(overrideValues?: Record<string, unknown>): Promise<void> {
    const flowId = this._cfg.flow?.flow_id;
    if (!this.hass || !flowId) return;
    this._cfg = { ...this._cfg, saving: true, error: "", savedMsg: "" };
    try {
      const next = await submitIntegrationOptionsFlow(
        this.hass,
        flowId,
        overrideValues ?? this._cfg.values,
      );
      if (next.type === "form" || next.type === "menu") {
        const hist = [...(this._cfg.stepHistory ?? []), next.step_id || next.type];
        this._cfg = {
          ...this._cfg,
          saving: false,
          flow: next,
          stepHistory: hist,
          values: next.type === "form" ? extractFlowValues(next) : this._cfg.values,
        };
      } else {
        this._cfg = { ...this._cfg, saving: false, flow: next, savedMsg: "Settings saved." };
      }
    } catch (err) {
      this._cfg = { ...this._cfg, saving: false, error: err instanceof Error ? err.message : String(err) };
    }
  }

  private async _reloadEntry(entryId: string): Promise<void> {
    if (!this.hass) return;
    this._cfg = { ...this._cfg, reloadingEntry: true, error: "" };
    try {
      await reloadIntegrationConfigEntry(this.hass, entryId);
      this._toast = "Integration entry reloaded.";
      await this._loadConfig(entryId);
      await this._loadOverview();
    } catch (err) {
      this._cfg = { ...this._cfg, error: err instanceof Error ? err.message : String(err) };
    } finally {
      this._cfg = { ...this._cfg, reloadingEntry: false };
    }
  }

  private async _loadIssues(): Promise<void> {
    this._about = { ...this._about, issuesLoading: true, issuesError: "" };
    try {
      const issues = await fetchOpenGitHubIssues(repoMeta.githubRepo);
      this._about = { ...this._about, issues, issuesLoading: false };
    } catch (err) {
      this._about = { ...this._about, issuesLoading: false, issuesError: err instanceof Error ? err.message : String(err) };
    }
  }

  render() {
    const cfg = repoMeta.panelConfig;
    const overviewEnabled = cfg?.overviewMode !== "disabled";
    const customEnabled = cfg?.customSubpage?.enabled !== false;
    const tabs: HaNavItem<PrimaryTab>[] = [];

    const overviewItem: HaNavItem<PrimaryTab> = {
      id: "overview",
      label: "Overview",
      badge: this._overview.entities.length || undefined,
      icon: svg`<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>`,
    };
    const customItem: HaNavItem<PrimaryTab> = {
      id: "custom",
      label: cfg?.customSubpage?.label || "Details",
      icon: svg`<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/></svg>`,
    };

    if (cfg?.overviewMode === "subpage") {
      if (customEnabled) tabs.push(customItem);
      tabs.push(overviewItem);
    } else {
      if (overviewEnabled) tabs.push(overviewItem);
      if (customEnabled) tabs.push(customItem);
    }

    const icon = svg`<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z"/></svg>`;
    const defaultTab = tabs[0]?.id ?? "overview";

    return html`
      ${renderHaTopBar({
        host: this,
        title: repoMeta.name,
        icon,
        showBack: this._tab !== defaultTab,
        onBack: () => (this._tab = defaultTab),
      })}
      <div class="ha-content">
        ${this._tab === "overview" && overviewEnabled
          ? renderHomeView(this.hass, repoMeta, this._overview, {
              onStateChange: (patch) => (this._overview = { ...this._overview, ...patch }),
              onReload: () => void this._loadOverview(),
              onNotify: (msg) => (this._toast = msg),
              onOpenSettings: () => this._openSystem("config"),
            })
          : this._tab === "custom" && customEnabled
            ? renderCustomView(repoMeta)
            : html`
                <div class="ha-subtabs">
                  <button class="ha-subtab ${this._sysTab === "config" ? "active" : ""}" @click=${() => this._openSystem("config")}>
                    Settings
                  </button>
                  <button class="ha-subtab ${this._sysTab === "about" ? "active" : ""}" @click=${() => this._openSystem("about")}>
                    About & README
                  </button>
                </div>
                ${this._sysTab === "config"
                  ? renderConfigView(
                      repoMeta.domain,
                      this._cfg,
                      (k, v) => (this._cfg = { ...this._cfg, values: { ...this._cfg.values, [k]: v } }),
                      () => void this._saveConfig(),
                      (eid) => void this._loadConfig(eid),
                      this,
                      {
                        meta: repoMeta,
                        hass: this.hass,
                        onToggleInfo: (key) =>
                          (this._cfg = {
                            ...this._cfg,
                            openInfoKeys: { ...this._cfg.openInfoKeys, [key]: !this._cfg.openInfoKeys?.[key] },
                          }),
                        onToggleSecret: (key) =>
                          (this._cfg = {
                            ...this._cfg,
                            revealedSecrets: { ...this._cfg.revealedSecrets, [key]: !this._cfg.revealedSecrets?.[key] },
                          }),
                        onSelectMenu: (nextStepId) => void this._saveConfig({ next_step_id: nextStepId }),
                        onOpenReadme: (sectionId) => {
                          this._about = { ...this._about, subTab: "readme", readmeSectionId: sectionId };
                          this._openSystem("about");
                        },
                        onReloadEntry: (eid) => void this._reloadEntry(eid),
                      },
                    )
                  : renderAboutView(
                      repoMeta,
                      this._about,
                      (patch) => {
                        this._about = { ...this._about, ...patch };
                        if (patch.subTab === "issues" && !this._about.issues && !this._about.issuesLoading) {
                          void this._loadIssues();
                        }
                      },
                      () => void this._loadIssues(),
                    )}
              `}
      </div>
      ${this._toast ? renderToast(this._toast, "info", undefined, undefined, () => (this._toast = "")) : nothing}
      ${renderHaNav(tabs, this._tab === "system" ? defaultTab : this._tab, (id) => (this._tab = id), "Navigation", {
        active: this._tab === "system",
        label: "Settings & About",
        onClick: () => this._openSystem(this._sysTab),
      })}
    `;
  }
}
