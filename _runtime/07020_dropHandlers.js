// _runtime/07020_dropHandlers.js
import handlerIDToTag from "06973_handlerIDToTag.js";
import RNGestureHandlerModuleDefault from "06999_RNGestureHandlerModule.js";
import transformIntoHandlerTags from "07001_transformIntoHandlerTags.js";
import MountRegistry2 from "07005_MountRegistry.js";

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
