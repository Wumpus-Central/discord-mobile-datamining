// === Module 10028: IOSAnchoredChatScrollerExperiment ===

// Module 10028 (IOSAnchoredChatScrollerExperiment)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import NativeUserDefaultsModuleDefault from "NativeUserDefaultsModule" /* 10029 */;
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-09-ios-anchored-chat-scroller", kind: "user", defaultConfig: { enabled: false }, variations: null };
let obj2 = { 1: null };
obj2[1] = { enabled: true };
obj.variations = obj2;
const config = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/messages/native/IOSAnchoredChatScrollerExperiment.tsx");

export function shouldUseIOSAnchoredChatScroller(location) {
  return config.getConfig({ location: location.location }).enabled;
}
export function isIOSAnchoredChatScrollerEnabled() {
  let tmp = isIOSResult;
  if (isIOSResult == null) {
    isIOSResult = PlatformUtils.isIOS();
    if (isIOSResult) {
      const obj2 = NativeUserDefaultsModuleDefault;
      let prop;
      if (obj2 != null) {
        prop = obj2.getConstants().isAnchoredChatScrollerEnabled;
      }
      isIOSResult = true === prop;
    }
    tmp = isIOSResult;
  }
  return tmp;
}