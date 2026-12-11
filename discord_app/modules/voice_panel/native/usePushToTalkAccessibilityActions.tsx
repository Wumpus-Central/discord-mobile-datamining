// discord_app/modules/voice_panel/native/usePushToTalkAccessibilityActions.tsx
import util from "../../../intl/index.native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const speak = "speak";
const stopSpeaking = "stopSpeaking";
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/usePushToTalkAccessibilityActions.tsx");

export default function usePushToTalkAccessibilityActions(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  let obj = { accessibilityActions: null, onAccessibilityAction: null };
  items = [arg0];
  obj.accessibilityActions = noop.useMemo(() => {
    const obj = { name: null, label: null };
    if (closure_0) {
      obj.name = stopSpeaking;
      const intl2 = util.intl;
      obj.label = intl2.string(util.t.u9HEXB);
      items = [obj];
      let items1 = items;
    } else {
      obj.name = speak;
      const intl = util.intl;
      obj.label = intl.string(util.t["8w1tIR"]);
      items1 = [obj];
    }
    return items1;
  }, items);
  let items1 = [arg1];
  obj.onAccessibilityAction = noop.useCallback((nativeEvent) => {
    const actionName = nativeEvent.nativeEvent.actionName;
    if (speak === actionName) {
      closure_1(true);
    } else if (stopSpeaking === actionName) {
      closure_1(false);
    }
  }, items1);
  return obj;
}
