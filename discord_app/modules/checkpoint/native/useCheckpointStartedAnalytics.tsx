// === Module 12897: useCheckpointStartedAnalytics ===

// Module 12897 (useCheckpointStartedAnalytics)
import useMountEffectDefault from "useMountEffect" /* 5864 */;
import Tracking from "Tracking" /* 12866 */;
import CheckpointSessionAnalyticsManagerDefault from "CheckpointSessionAnalyticsManager" /* 12867 */;
import AppStateStore from "AppStateStore" /* 2126 */;

require = fn;
const AppStates = fn(1071).AppStates;
const size = fn(2);
let result = size.fileFinishedImporting("modules/checkpoint/native/useCheckpointStartedAnalytics.tsx");

export default function useCheckpointStartedAnalytics(arg0) {
  closure_0 = arg0;
  useMountEffectDefault(() => {
    const obj = CheckpointSessionAnalyticsManagerDefault;
    obj.initialize({ isForeground: AppStateStore.getState() === AppStates.ACTIVE });
    const obj2 = { isForeground: AppStateStore.getState() === AppStates.ACTIVE };
    const result = Tracking.trackCheckpoint2026Started(closure_0);
  });
};