// discord_app/modules/voice_panel/native/controls/buttons/VoicePanelSoundboardButton.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../../intl/index.native.tsx";
import NativeViewDefault from "../../../../core/native/NativeView.tsx";
import IndicatorDot from "../../../../../design/components/IndicatorDot/native/IndicatorDot.native.tsx";
import VoicePanelStateContextDefault from "../../VoicePanelStateContext.tsx";
import SoundboardIcon from "../../../../../design/components/Icon/native/redesign/generated/SoundboardIcon.tsx";
import SoundboardNewSoundsBadgeMobileExperiment from "../../../../soundboard/native/SoundboardNewSoundsBadgeMobileExperiment.tsx";
import useSoundboardConfig from "../../hooks/useSoundboardConfig.tsx";
import VoicePanelStyles from "VoicePanelStyles.tsx";
import VoicePanelAnimatedButtonWrapperDefault from "VoicePanelAnimatedButtonWrapper.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";

const useSoundboardConfigDefault = useSoundboardConfig;

require = fn;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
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
let closure_6 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/controls/buttons/VoicePanelSoundboardButton.tsx");

export default function SoundboardButton(arg0) {
  ({ props, wrapperSpecs } = arg0);
  const channelId = noop.useContext(VoicePanelStateContextDefault).channelId;
  const tmp3 = closure_6();
  const voicePanelButtonStyles = VoicePanelStyles.useVoicePanelButtonStyles(wrapperSpecs);
  ({ disabled, handlePress, disabledAccessibilityHint, visible } = useSoundboardConfigDefault(
    channelId,
    useSoundboardConfig.SoundboardButtonLocation.VOICE_PANEL_CONTROLS,
  ));
  if (disabled) {
    let color = nativeDefault.colors.ICON_MUTED;
  } else {
    color = voicePanelButtonStyles.iconFill.color;
  }
  const tmp6Result = useSoundboardConfigDefault(
    channelId,
    useSoundboardConfig.SoundboardButtonLocation.VOICE_PANEL_CONTROLS,
  );
  let tmp12Result =
    SoundboardNewSoundsBadgeMobileExperiment.useShowSoundboardNewSoundsDotMobile(
      channelId,
      "VoicePanelSoundboardButton",
    ) && !disabled;
  let tmp10Result = null;
  if (visible) {
    const element = {
      onPress: handlePress,
      disabled,
      props,
      accessibilityLabel: null,
      accessibilityHint: null,
      children: null,
    };
    const intl = util.intl;
    const t = util.t;
    element.accessibilityLabel = intl.string(tmp12Result ? t.D923q4 : t["6EJvHt"]);
    element.accessibilityHint = disabledAccessibilityHint;
    const obj2 = { style: null };
    items = [tmp3.circle];
    const obj3 = { backgroundColor: voicePanelButtonStyles.iconBg.backgroundColor };
    items[1] = obj3;
    obj2.style = items;
    const items1 = [React4(NativeViewDefault, obj2)];
    const obj4 = { style: tmp3.iconContainer, children: null };
    const tmpResult = VoicePanelAnimatedButtonWrapperDefault;
    const tmpResult4 = NativeViewDefault;
    const obj5 = { color };
    const items2 = [React4(SoundboardIcon.SoundboardIcon, obj5)];
    if (tmp12Result) {
      const obj6 = { style: tmp3.newSoundsDot, children: React4(IndicatorDot.IndicatorDot, { size: "sm" }) };
      tmp12Result = React4(NativeViewDefault, obj6);
      const tmpResult6 = NativeViewDefault;
    }
    const obj7 = { children: null };
    items2[1] = tmp12Result;
    obj7.children = items2;
    obj4.children = hasOwnProperty(NativeViewDefault, obj7);
    items1[1] = React4(tmpResult4, obj4);
    element.children = items1;
    tmp10Result = hasOwnProperty(tmpResult, element);
    const tmpResult5 = NativeViewDefault;
  }
  return tmp10Result;
}
