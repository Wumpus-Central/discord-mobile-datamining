// === Module 14651: GuildTagAnalytics ===

// Module 14651 (GuildTagAnalytics)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/guild_tag/GuildTagAnalytics.tsx");

export function trackServerTagCreateClicked(GuildProfileCreateTagUpsell, blocked_by_unsaved_changes) {
  AnalyticsUtilsDefault.track(AnalyticEvents.SERVER_TAG_CREATE_CLICKED, { location: GuildProfileCreateTagUpsell, blocked_by_unsaved_changes });
}