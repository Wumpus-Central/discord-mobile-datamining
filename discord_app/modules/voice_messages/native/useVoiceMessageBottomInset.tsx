// === Module 13809: useVoiceMessageBottomInset ===

// Module 13809 (useVoiceMessageBottomInset)
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import spring_spring from "spring/spring" /* 5937 */;
import useKeyboardAnimatedValueDefault from "useKeyboardAnimatedValue" /* 6871 */;
import useSafeAreaInsetsKeyboardAwareDefault from "useSafeAreaInsetsKeyboardAware" /* 7519 */;
import VoicePanelSheetMorph from "VoicePanelSheetMorph" /* 12253 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
let closure_4 = { code: "(function useVoiceMessageBottomInsetTsx1(){let[animatedInsetsBottom,animatedDockHeight]=this.__closure;return Math.max(animatedInsetsBottom.get(),animatedDockHeight.get());})" };
const size = fn(2);
let result = size.fileFinishedImporting("modules/voice_messages/native/useVoiceMessageBottomInset.tsx");

export default function useVoiceMessageBottomInset() {
  const insets = useSafeAreaInsetsKeyboardAwareDefault({ includeCustomKeyboardHeight: true, includeKeyboardHeight: true }).insets;
  const tmp = useKeyboardAnimatedValueDefault(insets.bottom);
  const obj = require("ConjureConnectedAppsDock");
  const connectedConjureAppsDockHeight = obj.useConnectedConjureAppsDockHeight(require("VoicePanelDockLayout").useChannelDockHeight(), useSafeAreaInsetsDefault().bottom);
  _require = connectedConjureAppsDockHeight;
  const obj2 = require("VoicePanelDockLayout");
  const sharedValue = require("module_1662").useSharedValue(connectedConjureAppsDockHeight);
  items = [sharedValue, connectedConjureAppsDockHeight];
  const effect = noop.useEffect(() => {
    const result = _undefined2.set(spring_spring.withSpring(c0, VoicePanelSheetMorph.DOCK_SPACE_SPRING_CONFIG));
  }, items);
  const obj3 = require("module_1662");
  const items1 = [closure_4, tmp, sharedValue];
  _require = undefined;
  importDefault = undefined;
  [tmp5, tmp6, tmp7] = items1;
  function useVoiceMessageBottomInsetTsx1() {
    value = _undefined.get();
    return Math.max(value, _undefined2.get());
  }
  const items2 = [tmp6, tmp7];
  useVoiceMessageBottomInsetTsx1.__closure = items2;
  useVoiceMessageBottomInsetTsx1.__workletHash = 9835465598919;
  useVoiceMessageBottomInsetTsx1.__initData = tmp5;
  const obj4 = require("module_1662");
  return { bottomInset: require("module_1662").useDerivedValue(useVoiceMessageBottomInsetTsx1), targetBottomInset: Math.max(insets.bottom, connectedConjureAppsDockHeight) };
};