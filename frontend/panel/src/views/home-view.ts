import { html, nothing, type TemplateResult } from "lit";
import {
  type AutoOverviewCallbacks,
  type AutoOverviewState,
  type HaRepoMeta,
  type OverviewHassApi,
  renderAutoOverview,
} from "../../../shared/ha-ui";

/**
 * Default Overview — dynamically renders all integration devices, entities, and attributes.
 * You can customize this file by passing `slots` (`headerSlot`, `beforeDevicesSlot`, `afterDevicesSlot`)
 * to `renderAutoOverview(...)` without losing automatic entity/attribute generation.
 */
export function renderHomeView(
  hass: OverviewHassApi | undefined,
  meta: HaRepoMeta,
  state: AutoOverviewState,
  callbacks: AutoOverviewCallbacks,
): TemplateResult {
  return renderAutoOverview(hass, meta, state, callbacks, {
    beforeDevicesSlot: nothing,
  });
}
