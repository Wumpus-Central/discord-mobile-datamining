// discord_app/modules/messages/native/IOSAnchoredChatScrollerExperiment.tsx
import PlatformUtils from "../../../utils/PlatformUtils.tsx";
import NativeUserDefaultsModuleDefault from "../../../../discord_common/js/packages/rtn-codegen/js/NativeUserDefaultsModule.tsx";
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

let obj = {
  name: "2026-09-ios-anchored-chat-scroller",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: null,
};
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
