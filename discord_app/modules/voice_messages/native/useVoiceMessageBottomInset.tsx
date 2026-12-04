// === Module 13038: useVoiceMessageBottomInset ===

// Module 13038 (useVoiceMessageBottomInset)
import spring_spring from "spring/spring" /* 5747 */;
import useKeyboardAnimatedValueDefault from "useKeyboardAnimatedValue" /* 6672 */;
import useSafeAreaInsetsKeyboardAwareDefault from "useSafeAreaInsetsKeyboardAware" /* 7320 */;
import VoicePanelSheetMorph from "VoicePanelSheetMorph" /* 11527 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
let closure_4 = { code: "(function useVoiceMessageBottomInsetTsx1(){let[animatedInsetsBottom,animatedDockHeight]=this.__closure;return Math.max(animatedInsetsBottom.get(),animatedDockHeight.get());})" };
const size = fn(2);
let result = size.fileFinishedImporting("modules/voice_messages/native/useVoiceMessageBottomInset.tsx");

export default function useVoiceMessageBottomInset() {
  const insets = useSafeAreaInsetsKeyboardAwareDefault({ includeCustomKeyboardHeight: true, includeKeyboardHeight: true }).insets;
  const tmp = useKeyboardAnimatedValueDefault(insets.bottom);
  const channelDockHeight = require("VoicePanelDockLayout").useChannelDockHeight();
  _require = channelDockHeight;
  const obj = require("VoicePanelDockLayout");
  const sharedValue = require("module_1658").useSharedValue(channelDockHeight);
  items = [sharedValue, channelDockHeight];
  const effect = noop.useEffect(() => {
    const result = _undefined2.set(spring_spring.withSpring(c0, VoicePanelSheetMorph.DOCK_SPACE_SPRING_CONFIG));
  }, items);
  const obj2 = require("module_1658");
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
  const obj3 = require("module_1658");
  return { bottomInset: require("module_1658").useDerivedValue(useVoiceMessageBottomInsetTsx1), targetBottomInset: Math.max(insets.bottom, channelDockHeight) };
};