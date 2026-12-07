// === Module 12560: useCheckpointScreenshotAnalytics ===

// Module 12560 (useCheckpointScreenshotAnalytics)
import Tracking from "Tracking" /* 12524 */;
import noop from "module_19" /* 19 */;

require = fn;
get_ActivityIndicator = fn(17);
({ NativeEventEmitter: c3, NativeModules: closure_4 } = get_ActivityIndicator);
const size = fn(2);
const result = size.fileFinishedImporting("modules/checkpoint/native/useCheckpointScreenshotAnalytics.tsx");

export default function useCheckpointScreenshotAnalytics() {
  const effect = noop.useEffect(() => {
    closure_0 = new closure_1_3(ScreenshotHelper.ScreenshotHelper).addListener("screenshotTaken", Tracking.trackCheckpoint2026ScreenshotTaken);
    return () => closure_0.remove();
  }, []);
};