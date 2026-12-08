// === Module 7020: dropHandlers ===

// Module 7020 (dropHandlers)
import handlerIDToTag from "handlerIDToTag" /* 6973 */;
import RNGestureHandlerModuleDefault from "RNGestureHandlerModule" /* 6999 */;
import transformIntoHandlerTags from "transformIntoHandlerTags" /* 7001 */;
import MountRegistry2 from "MountRegistry" /* 7005 */;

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