// discord_app/modules/guild_tag/GuildTagAnalytics.tsx
import Constants from "../../Constants.tsx";
import AnalyticsUtilsDefault from "../../utils/AnalyticsUtils.tsx";
import size from "../../../_runtime/metro/00002__.js";

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/guild_tag/GuildTagAnalytics.tsx");

export function trackServerTagCreateClicked(GuildProfileCreateTagUpsell, blocked_by_unsaved_changes) {
  AnalyticsUtilsDefault.track(AnalyticEvents.SERVER_TAG_CREATE_CLICKED, {
    location: GuildProfileCreateTagUpsell,
    blocked_by_unsaved_changes,
  });
}
