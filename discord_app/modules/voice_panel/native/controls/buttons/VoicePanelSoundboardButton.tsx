// discord_app/modules/voice_panel/native/controls/buttons/VoicePanelSoundboardButton.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import NativeViewDefault from "../../../../core/native/NativeView.tsx";
import VoicePanelStateContextDefault from "../../VoicePanelStateContext.tsx";
import useSoundboardConfigDefault from "../../hooks/useSoundboardConfig.tsx";
import VoicePanelAnimatedButtonWrapperDefault from "VoicePanelAnimatedButtonWrapper.tsx";
import useSoundboardCoachmarkDefault from "../../../../video_calls/native/useSoundboardCoachmark.tsx";
import SoundboardButtonCoachmarkDefault from "SoundboardButtonCoachmark.tsx";
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../../../stores/ChannelStore.tsx";

const require = fn;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault, Fragment: closure_8 } = jsxProd);
const createStyles = fn(5218);
let obj2 = { circle: null, iconContainer: null, newSoundsDot: null };
let size = { width: "100%", height: "100%", borderRadius: nativeDefault.radii.round };
obj2.circle = size;
obj2.iconContainer = {
  position: "absolute",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  height: "100%",
};
obj2.newSoundsDot = { position: "absolute", right: 0, bottom: 0 };
let closure_9 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/controls/buttons/VoicePanelSoundboardButton.tsx");

export default function SoundboardButton(wrapperSpecs) {
  wrapperSpecs = wrapperSpecs.wrapperSpecs;
  const channelId = noop.useContext(VoicePanelStateContextDefault).channelId;
  const tmp3 = closure_9();
  const voicePanelButtonStyles = channelId(20203).useVoicePanelButtonStyles(wrapperSpecs);
  const obj2 = channelId(20203);
  ({ disabled, visible, handlePress, disabledAccessibilityHint } = useSoundboardConfigDefault(
    channelId,
    channelId(18861).SoundboardButtonLocation.VOICE_PANEL_CONTROLS,
  ));
  if (disabled) {
    let color = nativeDefault.colors.ICON_MUTED;
  } else {
    color = voicePanelButtonStyles.iconFill.color;
  }
  const tmp6Result = useSoundboardConfigDefault(
    channelId,
    channelId(18861).SoundboardButtonLocation.VOICE_PANEL_CONTROLS,
  );
  let tmp21Result =
    channelId(18859).useShowSoundboardNewSoundsDotMobile(channelId, "VoicePanelSoundboardButton") && !disabled;
  const tmp4Result = channelId(18859);
  items = [ChannelStore];
  const stateFromStores = channelId(504).useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  const tmp4Result4 = channelId(504);
  const derivedStateFromSharedValue = channelId(8874).useDerivedStateFromSharedValue(
    wrapperSpecs,
    (hidden) => !hidden.hidden,
  );
  const tmp4Result5 = channelId(8874);
  let tmp11 = visible;
  if (visible) {
    tmp11 = derivedStateFromSharedValue;
  }
  const soundboardMobileNUXConfig = channelId(18862).useSoundboardMobileNUXConfig({
    location: "VoicePanelSoundboardButton",
    trackExposure: tmp11,
  });
  const ref = noop.useRef(null);
  _slicedToArray(useSoundboardCoachmarkDefault(channelId, wrapperSpecs), 2);
  let tmp18Result = null;
  if (visible) {
    const element = {
      onPress: handlePress,
      disabled,
      props: wrapperSpecs.props,
      accessibilityLabel: null,
      accessibilityHint: null,
      children: null,
    };
    const intl = tmp4(1113).intl;
    const t = tmp4(1113).t;
    element.accessibilityLabel = intl.string(tmp21Result ? t.D923q4 : t["6EJvHt"]);
    element.accessibilityHint = disabledAccessibilityHint;
    const obj3 = { style: null };
    const items1 = [tmp3.circle];
    const obj4 = { backgroundColor: voicePanelButtonStyles.iconBg.backgroundColor };
    items1[1] = obj4;
    obj3.style = items1;
    const items2 = [closure_6(NativeViewDefault, obj3)];
    const obj5 = { ref, style: tmp3.iconContainer, children: null };
    const tmpResult = VoicePanelAnimatedButtonWrapperDefault;
    const tmpResult4 = NativeViewDefault;
    const obj6 = { color };
    const items3 = [closure_6(tmp4(13339).SoundboardIcon, obj6)];
    if (tmp21Result) {
      const obj7 = { style: tmp3.newSoundsDot, children: closure_6(tmp4(8777).IndicatorDot, { size: "sm" }) };
      tmp21Result = closure_6(NativeViewDefault, obj7);
      const tmpResult6 = NativeViewDefault;
    }
    const obj8 = { children: null };
    const obj9 = { children: null };
    items3[1] = tmp21Result;
    obj9.children = items3;
    obj5.children = closure_7(NativeViewDefault, obj9);
    items2[1] = closure_6(tmpResult4, obj5);
    element.children = items2;
    const items4 = [closure_7(tmpResult, element)];
    const obj10 = { anchorRef: ref, isVisible: tmp15, channel: stateFromStores, markAsDismissed: tmp16 };
    items4[1] = closure_6(SoundboardButtonCoachmarkDefault, obj10);
    obj8.children = items4;
    tmp18Result = closure_7(closure_8, obj8);
    const tmpResult5 = NativeViewDefault;
  }
  return tmp18Result;
}
