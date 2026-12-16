// discord_app/modules/main_tabs_v2/native/channel/useSafeAreaBottomKeyboardInfoController.tsx
import NativeSafeAreaInsetsModuleDefault from "../../../../../discord_common/js/packages/rtn-codegen/js/NativeSafeAreaInsetsModule.tsx";
import KeyboardStateDebuggingDefault from "../../../keyboard/KeyboardStateDebugging.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
let MetaQuestUtils = fn(1632);
MetaQuestUtils = MetaQuestUtils.isMetaQuest();
let closure_5 = {
  code: "(function useSafeAreaBottomKeyboardInfoControllerTsx1(e){let[scheduleOnRN,workletKeyboardStateDebuggingKeyboardControllerWorkletEvent,IS_SYSTEM_KEYBOARD_EXTERNAL,keyboardOverlapsCurrentAppEntry,keyboardOpenedHeight]=this.__closure;scheduleOnRN(workletKeyboardStateDebuggingKeyboardControllerWorkletEvent,'onStart',e.height);if(IS_SYSTEM_KEYBOARD_EXTERNAL)return;if(e.height>0&&keyboardOverlapsCurrentAppEntry.get()){keyboardOpenedHeight.set(e.height);}})",
};
let closure_6 = {
  code: "(function useSafeAreaBottomKeyboardInfoControllerTsx2(e){let[scheduleOnRN,workletKeyboardStateDebuggingKeyboardControllerWorkletEvent,IS_SYSTEM_KEYBOARD_EXTERNAL,keyboardOverlapsCurrentAppEntry,keyboardOpenedHeight]=this.__closure;scheduleOnRN(workletKeyboardStateDebuggingKeyboardControllerWorkletEvent,'onEnd',e.height);if(IS_SYSTEM_KEYBOARD_EXTERNAL)return;if(e.height>0&&keyboardOverlapsCurrentAppEntry.get()){keyboardOpenedHeight.set(e.height);}})",
};
const size = fn(2);
let result = size.fileFinishedImporting(
  "modules/main_tabs_v2/native/channel/useSafeAreaBottomKeyboardInfoController.tsx",
);

export default function useSafeAreaBottomKeyboardInfoController() {
  const appEntryKey = require("AppEntryKeyContext").useAppEntryKey();
  _require = appEntryKey;
  let num = 0;
  if (!c4) {
    const KeyboardController = tmp(1649).KeyboardController;
    const stateResult = KeyboardController.state();
    let num2;
    if (stateResult != null) {
      num2 = stateResult.height;
    }
    if (num2 == null) {
      num2 = 0;
    }
    num = num2;
  }
  let tmp7 = 0 !== num;
  if (tmp7) {
    closure_129_0 = appEntryKey;
    let isAndroidResult = tmp(1382).isAndroid();
    let tmp9 = !isAndroidResult;
    if (isAndroidResult) {
      let tmp11 = NativeSafeAreaInsetsModuleDefault.getImeInsets(false, appEntryKey) > 0;
      if (!tmp11) {
        let APP_ENTRY_KEYS = tmp(1648).APP_ENTRY_KEYS;
        let someResult = APP_ENTRY_KEYS.some((item) => {
          let tmp = item !== closure_0;
          if (tmp) {
            tmp = closure_1(dependencyMap[3]).getImeInsets(false, item) > 0;
            const obj = closure_1(dependencyMap[3]);
          }
          return tmp;
        });
        let tmp13 = !someResult;
        if (!someResult) {
          tmp13 = null;
        }
        tmp11 = tmp13;
      }
      tmp9 = tmp11;
    }
    tmp7 = true === tmp9;
    const tmpResult = tmp(1382);
  }
  let num3 = 0;
  if (tmp7) {
    num3 = num;
  }
  let obj = require("AppEntryKeyContext");
  const keyboardOpenedHeight = require("../../../../../_runtime/metro/01660__.js").useSharedValue(num3);
  const tmpResult5 = require("../../../../../_runtime/metro/01660__.js");
  const keyboardOpenOrOpening = require("../../../../../_runtime/metro/01660__.js").useSharedValue(tmp7);
  const tmpResult6 = require("../../../../../_runtime/metro/01660__.js");
  const keyboardOverlapsCurrentAppEntry = require("../../../../../_runtime/metro/01660__.js").useSharedValue(tmp7);
  noop = keyboardOverlapsCurrentAppEntry;
  items = [appEntryKey, keyboardOpenOrOpening, keyboardOpenedHeight, keyboardOverlapsCurrentAppEntry];
  const effect = noop.useEffect(() => {
    function handleKeyboardShow(height) {
      if (height > 0) {
        closure_0 = c0;
        const isAndroidResult = c0(c2[2]).isAndroid();
        let tmp5 = !isAndroidResult;
        if (isAndroidResult) {
          let tmp2 = c1(c2[3]).getImeInsets(false, c0) > 0;
          if (!tmp2) {
            const APP_ENTRY_KEYS = c0(c2[4]).APP_ENTRY_KEYS;
            const someResult = APP_ENTRY_KEYS.some((item) => {
              let tmp = item !== closure_0;
              if (tmp) {
                tmp = closure_1(dependencyMap[3]).getImeInsets(false, item) > 0;
                const obj = closure_1(dependencyMap[3]);
              }
              return tmp;
            });
            let tmp4 = !someResult;
            if (!someResult) {
              tmp4 = null;
            }
            tmp2 = tmp4;
          }
          tmp5 = tmp2;
          let obj = c1(c2[3]);
        }
        if (null != tmp5) {
          const result = closure_3.set(tmp5);
        }
        if (false !== tmp5) {
          if (true === tmp5) {
            const result1 = dependencyMap.set(true);
            const result2 = closure_1.set(height);
          }
        } else {
          const result3 = dependencyMap.set(false);
        }
        const obj2 = c0(c2[2]);
      }
    }
    if (!c4) {
      _undefined = false;
      const KeyboardEvents = _undefined(_undefined2[6]).KeyboardEvents;
      closure_1 = KeyboardEvents.addListener("keyboardWillShow", (height) => {
        const result = KeyboardStateDebuggingDefault.keyboardControllerKeyboardWillShow(height.height);
        c0 = true;
        handleKeyboardShow(height.height);
      });
      const KeyboardEvents2 = _undefined(_undefined2[6]).KeyboardEvents;
      closure_2 = KeyboardEvents2.addListener("keyboardDidShow", (height) => {
        const result = KeyboardStateDebuggingDefault.keyboardControllerKeyboardDidShow(height.height);
        c0 = false;
        handleKeyboardShow(height.height);
      });
      const KeyboardEvents3 = _undefined(_undefined2[6]).KeyboardEvents;
      closure_3 = KeyboardEvents3.addListener("keyboardWillHide", () => {
        const result = KeyboardStateDebuggingDefault.keyboardControllerKeyboardWillHide();
        if (c3.get()) {
          if (!c0) {
            const result1 = c2.set(false);
          }
        }
      });
      const KeyboardEvents4 = _undefined(_undefined2[6]).KeyboardEvents;
      closure_4 = KeyboardEvents4.addListener("keyboardDidHide", () => {
        const result = KeyboardStateDebuggingDefault.keyboardControllerKeyboardDidHide();
        if (c3.get()) {
          c0 = false;
          const result1 = c2.set(false);
        }
      });
      return () => {
        closure_1.remove();
        closure_2.remove();
        closure_3.remove();
        closure_4.remove();
      };
    }
  }, items);
  const keyboardControllerWorkletEvent = KeyboardStateDebuggingDefault.keyboardControllerWorkletEvent;
  const tmpResult7 = require("../../../../../_runtime/metro/01660__.js");
  const items1 = [
    closure_5,
    require("../../../../../_runtime/metro/01713__.js").scheduleOnRN,
    keyboardControllerWorkletEvent,
    c4,
    keyboardOverlapsCurrentAppEntry,
    keyboardOpenedHeight,
  ];
  _require = undefined;
  c4 = undefined;
  [tmp18, tmp19, tmp20, tmp21, tmp22, tmp23] = items1;
  let obj2 = { onStart: null, onEnd: null };
  function useSafeAreaBottomKeyboardInfoControllerTsx1(height) {
    _undefined(c1, "onStart", height.height);
    if (!c2) {
      value = height.height > 0;
      if (value) {
        value = _undefined3.get();
      }
      if (value) {
        const result = _undefined4.set(height.height);
      }
    }
  }
  const items2 = [tmp19, tmp20, tmp21, tmp22, tmp23];
  useSafeAreaBottomKeyboardInfoControllerTsx1.__closure = items2;
  useSafeAreaBottomKeyboardInfoControllerTsx1.__workletHash = 13090011129344;
  useSafeAreaBottomKeyboardInfoControllerTsx1.__initData = tmp18;
  obj2.onStart = useSafeAreaBottomKeyboardInfoControllerTsx1;
  const items3 = [
    closure_6,
    require("../../../../../_runtime/metro/01713__.js").scheduleOnRN,
    keyboardControllerWorkletEvent,
    c4,
    keyboardOverlapsCurrentAppEntry,
    keyboardOpenedHeight,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  [tmp24, tmp25, tmp26, tmp27, tmp28, tmp29] = items3;
  function useSafeAreaBottomKeyboardInfoControllerTsx2(height) {
    _undefined(c1, "onEnd", height.height);
    if (!c2) {
      value = height.height > 0;
      if (value) {
        value = _undefined3.get();
      }
      if (value) {
        const result = _undefined4.set(height.height);
      }
    }
  }
  const items4 = [tmp25, tmp26, tmp27, tmp28, tmp29];
  useSafeAreaBottomKeyboardInfoControllerTsx2.__closure = items4;
  useSafeAreaBottomKeyboardInfoControllerTsx2.__workletHash = 8653807290988;
  useSafeAreaBottomKeyboardInfoControllerTsx2.__initData = tmp24;
  obj2.onEnd = useSafeAreaBottomKeyboardInfoControllerTsx2;
  require("KeyboardChatScrollView").useKeyboardHandler(obj2, []);
  return { keyboardOpenOrOpening, keyboardOpenedHeight, keyboardOverlapsCurrentAppEntry };
}
export const IS_SYSTEM_KEYBOARD_EXTERNAL = MetaQuestUtils;
