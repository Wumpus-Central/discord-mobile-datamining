// === Module 20256: useIsDockCoveredByActivity ===

// Module 20256 (useIsDockCoveredByActivity)
import ActivityPanelUtils from "ActivityPanelUtils" /* 20210 */;
import FramesStore from "FramesStore" /* 5500 */;

require = fn;
const ActivityPanelModes = fn(5503).ActivityPanelModes;
const isLaunched = fn(5501).isLaunched;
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