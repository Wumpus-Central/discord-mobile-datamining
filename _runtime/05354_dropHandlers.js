// === Module 5354: dropHandlers ===

// Module 5354 (dropHandlers)
import handlerIDToTag from "handlerIDToTag" /* 5307 */;
import RNGestureHandlerModuleDefault from "RNGestureHandlerModule" /* 5333 */;
import transformIntoHandlerTags from "transformIntoHandlerTags" /* 5335 */;
import MountRegistry2 from "MountRegistry" /* 5339 */;

require = arg1;
importDefault = arg2;
const dependencyMap = arg6;

export function dropHandlers(current2) {
  for (const item10006 of tmp) {
    let obj = RNGestureHandlerModuleDefault;
    let dropGestureHandlerResult = obj.dropGestureHandler(item10006.handlerTag);
    let obj2 = handlerIDToTag;
    let unregisterHandlerResult = obj2.unregisterHandler(item10006.handlerTag, item10006.config.testId);
    let MountRegistry = MountRegistry2.MountRegistry;
    let gestureWillUnmountResult = MountRegistry.gestureWillUnmount(item10006);
    continue;
  }
  const result = transformIntoHandlerTags.scheduleFlushOperations();
}