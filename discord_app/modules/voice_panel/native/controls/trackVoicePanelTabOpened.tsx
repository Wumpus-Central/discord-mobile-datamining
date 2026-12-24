// discord_app/modules/voice_panel/native/controls/trackVoicePanelTabOpened.tsx
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import ReadStateStore from "../../../../stores/ReadStateStore.tsx";

const AnalyticEvents = fn(1071).AnalyticEvents;
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/controls/trackVoicePanelTabOpened.tsx");

export default function trackVoicePanelTabOpened(arg0, tab, source) {
  let hasUnreadResult = ReadStateStore.hasUnread(arg0);
  if (!hasUnreadResult) {
    hasUnreadResult = ReadStateStore.getMentionCount(arg0) > 0;
  }
  AnalyticsUtilsDefault.track(AnalyticEvents.VOICE_PANEL_TAB_OPENED, { tab, source, is_chat_badged: hasUnreadResult });
  const obj3 = { tab, source, is_chat_badged: hasUnreadResult };
}
export const VoicePanelTabAnalyticsSources = {
  STORE: "store",
  GESTURE: "gesture",
  PREJOIN_BUTTON: "prejoin button",
  CONNECTED_BUTTON: "connected button",
  VOICE_CONTROLS: "voice controls",
  HEADER_BUTTON: "header button",
  DOCK_CONTEXT_MENU: "dock context menu",
  REMOTE_CONTROLS: "remote controls",
};
