// === Module 20105: useIsDockCoveredByActivity ===

// Module 20105 (useIsDockCoveredByActivity)
import ActivityPanelUtils from "ActivityPanelUtils" /* 20059 */;
import FramesStore from "FramesStore" /* 5434 */;

require = fn;
const ActivityPanelModes = fn(5437).ActivityPanelModes;
const isLaunched = fn(5435).isLaunched;
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/dock/useIsDockCoveredByActivity.tsx");

export default function useIsDockCoveredByActivity() {
  let isActivityPanelFullscreen = ActivityPanelUtils.useIsActivityPanelFullscreen();
  items = [FramesStore];
  if (!isActivityPanelFullscreen) {
    isActivityPanelFullscreen = obj2.useStateFromStores(items, () => {
      mainFrame = mainFrame.getMainFrame();
      let tmp2 = isLaunched(mainFrame);
      if (tmp2) {
        tmp2 = mainFrame.data.activityPanelMode === constants.PANEL;
      }
      return tmp2;
    });
  }
  return isActivityPanelFullscreen;
};