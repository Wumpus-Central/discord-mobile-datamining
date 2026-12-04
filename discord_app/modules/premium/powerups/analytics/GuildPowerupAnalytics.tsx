// discord_app/modules/premium/powerups/analytics/GuildPowerupAnalytics.tsx
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const AnalyticEvents = fn(1071).AnalyticEvents;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/powerups/analytics/GuildPowerupAnalytics.tsx");

export const ModalType = { DETAIL: "Boost Perk Shop Details", DEACTIVATE: "Boost Perk Shop Disable" };
export function useLogPowerupModalOpened(guildId, powerup, DEACTIVATE, sourceAnalyticsLocation) {
  const guild_id = guildId;
  noop = DEACTIVATE;
  const source_page = sourceAnalyticsLocation;
  items = [DEACTIVATE, guildId, powerup.skuId, sourceAnalyticsLocation];
  const effect = noop.useEffect(() => {
    AnalyticsUtilsDefault.track(AnalyticEvents.OPEN_MODAL, { type, sku_id: powerup.skuId, guild_id, source_page });
  }, items);
}
