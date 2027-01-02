// discord_app/modules/conjure/dictation/native/ConjureNativeDictationBar.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import useIsScreenReaderEnabled from "../../../a11y/native/useIsScreenReaderEnabled.native.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import setAccessibilityFocus from "../../../a11y/native/setAccessibilityFocus.android.tsx";
import ChatInputActionButtonDefault from "../../../chat_input/native/action_buttons/ChatInputActionButton.tsx";
import WakeLockDefault from "../../../device/native/WakeLock.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function LiveWaveform(getLevels) {
  getLevels = getLevels.getLevels;
  const waveform = _slicedToArray(noop.useState([]), 2);
  closure_1 = waveform[1];
  items = [getLevels];
  const effect = noop.useEffect(() => {
    const interval = setInterval(() => {
      const arr = closure_0();
      const bound = Math.max(0, arr.length - WAVEFORM_MAX_SAMPLES);
      const substr = arr.slice(bound);
      closure_1_1(
        substr.map((item, index) => {
          items = [item, bound + index];
          return items;
        }),
      );
    }, 100);
    return () => clearInterval(closure_0);
  }, items);
  return closure_8(getLevels(11556).ScrollingWaveform, { waveform: waveform[0] });
}
function FinishingIcon() {
  const obj = { size: "small", color: useToken.useToken(nativeDefault.colors.ICON_MUTED) };
  return React5(hasOwnProperty, obj);
}
get_ActivityIndicator = fn(17);
({ ActivityIndicator: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const WAVEFORM_MAX_SAMPLES = fn(11493).WAVEFORM_MAX_SAMPLES;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  bar: { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 },
  button: null,
  waveform: null,
};
let size = {
  width: nativeDefault.space.PX_32,
  height: nativeDefault.space.PX_32,
  marginHorizontal: 0,
  borderRadius: nativeDefault.radii.sm,
};
obj2.button = size;
let obj3 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj2.waveform = { flex: 1, height: nativeDefault.space.PX_24 };
let closure_10 = createStyles.createStyles(obj2);
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/dictation/native/ConjureNativeDictationBar.tsx");

export default function ConjureNativeDictationBar(dictation) {
  ({ phase, getLevels, cancel, confirm: _confirm } = dictation.dictation);
  const tmp = closure_10();
  const ref = noop.useRef(null);
  const effect = noop.useEffect(() => {
    if (obj.getIsScreenReaderEnabled()) {
      const obj2 = { ref };
      const result = setAccessibilityFocus.setAccessibilityFocus(obj2);
      const tmpResult = setAccessibilityFocus;
    }
    obj = useIsScreenReaderEnabled;
  }, []);
  let obj = { style: tmp.bar, children: null };
  items = [closure_8(WakeLockDefault, { wakeLockKey: "ConjureDictation" }), , ,];
  let obj2 = { style: tmp.button, IconComponent: ref(10853).XLargeIcon, onPress: cancel, accessibilityLabel: null };
  const intl = ref(1114).intl;
  obj2.accessibilityLabel = intl.string(_modDef4499.b8I0p0);
  items[1] = closure_8(ChatInputActionButtonDefault, obj2);
  const obj3 = { style: tmp.waveform, accessible: true, accessibilityLabel: null, children: null };
  const intl2 = ref(1114).intl;
  obj3.accessibilityLabel = intl2.string(_modDef4499.C7gsU1);
  obj3.children = closure_8(LiveWaveform, { getLevels });
  items[2] = closure_8(closure_6, obj3);
  const obj4 = {
    ref,
    style: tmp.button,
    IconComponent: null,
    disabled: null,
    onPress: null,
    accessibilityLabel: null,
    accessibilityState: null,
  };
  if ("finishing" === phase) {
    let CheckmarkLargeIcon = FinishingIcon;
  } else {
    CheckmarkLargeIcon = tmp11(7046).CheckmarkLargeIcon;
  }
  obj4.IconComponent = CheckmarkLargeIcon;
  obj4.disabled = "finishing" === phase;
  obj4.onPress = _confirm;
  const intl3 = tmp11(1114).intl;
  obj4.accessibilityLabel = intl3.string(_modDef4499.N3K0Bb);
  obj4.accessibilityState = { busy: "finishing" === phase, disabled: "finishing" === phase };
  items[3] = closure_8(ChatInputActionButtonDefault, obj4);
  obj.children = items;
  return closure_9(closure_6, obj);
}
