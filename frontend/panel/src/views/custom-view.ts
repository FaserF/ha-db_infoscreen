import { html, type TemplateResult } from "lit";
import { type HaRepoMeta, renderHeroCard, renderStatusPill } from "../../../shared/ha-ui";

/**
 * Integration-specific Custom Subpage — preserved across template syncs.
 * Customize `frontend/panel/src/views/custom-view.ts` with domain-specific dashboards, tools, or actions.
 */
export function renderCustomView(meta: HaRepoMeta): TemplateResult {
  return html`
    <div class="ha-tab-enter">
      ${renderHeroCard({
        eyebrow: meta.domain,
        value: meta.panelConfig?.customSubpage?.label || "Details",
        subtitle: `${meta.name} workspace`,
        badge: renderStatusPill(`v${meta.version}`, "accent"),
      })}
      <div class="ha-glass-card">
        <div class="ha-hero-eyebrow">Custom Subpage</div>
        <p style="margin:8px 0 0;font-size:0.86rem;color:var(--muted)">
          Customize <code>frontend/panel/src/views/custom-view.ts</code> with integration-specific controls and insights.
        </p>
      </div>
    </div>
  `;
}
