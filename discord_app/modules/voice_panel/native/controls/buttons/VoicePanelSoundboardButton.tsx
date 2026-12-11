// discord_app/modules/voice_panel/native/controls/buttons/VoicePanelSoundboardButton.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import VoicePanelStateContextDefault from "../../VoicePanelStateContext.tsx";
import useSoundboardConfigDefault from "../../hooks/useSoundboardConfig.tsx";
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../../../stores/ChannelStore.tsx";

const NativeViewDefault = tmp(6705);
const VoicePanelAnimatedButtonWrapperDefault = tmp(20145);
const useSoundboardCoachmarkDefault = tmp(20153);
const SoundboardButtonCoachmarkDefault = tmp(20154);
const require = fn;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault, Fragment: closure_8 } = jsxProd);
const createStyles = fn(5238);
let obj2 = { circle: null, iconContainer: null };
let size = { width: "100%", height: "100%", borderRadius: nativeDefault.radii.round };
obj2.circle = size;
obj2.iconContainer = {
  position: "absolute",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  height: "100%",
};
let closure_9 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/controls/buttons/VoicePanelSoundboardButton.tsx");

export default function SoundboardButton(wrapperSpecs) {
  wrapperSpecs = wrapperSpecs.wrapperSpecs;
  let tmp = importDefault;
  let tmp2 = dependencyMap;
  const channelId = noop.useContext(VoicePanelStateContextDefault).channelId;
  const tmp3 = closure_9();
  let tmp20Result = channelId;
  const voicePanelButtonStyles = channelId(20144).useVoicePanelButtonStyles(wrapperSpecs);
  const obj2 = channelId(20144);
  ({ disabled, visible, handlePress, disabledAccessibilityHint } = useSoundboardConfigDefault(
    channelId,
    channelId(18797).SoundboardButtonLocation.VOICE_PANEL_CONTROLS,
  ));
  if (disabled) {
    let color = nativeDefault.colors.ICON_MUTED;
  } else {
    color = voicePanelButtonStyles.iconFill.color;
  }
  const tmp6Result = useSoundboardConfigDefault(
    channelId,
    channelId(18797).SoundboardButtonLocation.VOICE_PANEL_CONTROLS,
  );
  const tmp8 =
    tmp20Result(18785).useShowSoundboardNewSoundsDotMobile(channelId, "VoicePanelSoundboardButton") && !disabled;
  const tmp20ResultResult = tmp20Result(18785);
  items = [ChannelStore];
  const stateFromStores = tmp20Result(504).useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  const tmp20ResultResult1 = tmp20Result(504);
  const derivedStateFromSharedValue = tmp20Result(8906).useDerivedStateFromSharedValue(
    wrapperSpecs,
    (hidden) => !hidden.hidden,
  );
  const tmp20ResultResult2 = tmp20Result(8906);
  let tmp11 = visible;
  if (visible) {
    tmp11 = derivedStateFromSharedValue;
  }
  const soundboardMobileNUXConfig = tmp20Result(18798).useSoundboardMobileNUXConfig({
    location: "VoicePanelSoundboardButton",
    trackExposure: tmp11,
  });
  const ref = noop.useRef(null);
  _slicedToArray(useSoundboardCoachmarkDefault(channelId, wrapperSpecs), 2);
  if (!visible) {
    return null;
  } else {
    let tmp17Result1 = VoicePanelAnimatedButtonWrapperDefault;
    let element = {
      onPress: handlePress,
      disabled,
      props: wrapperSpecs.props,
      accessibilityLabel: null,
      accessibilityHint: null,
      children: null,
    };
    const intl = tmp20Result(1113).intl;
    const t = tmp20Result(1113).t;
    element.accessibilityLabel = intl.string(tmp8 ? t.D923q4 : t["6EJvHt"]);
    element.accessibilityHint = disabledAccessibilityHint;
    const obj3 = { style: null };
    const items1 = [tmp3.circle];
    const obj4 = { backgroundColor: voicePanelButtonStyles.iconBg.backgroundColor };
    items1[1] = obj4;
    obj3.style = items1;
    const items2 = [closure_6(NativeViewDefault, obj3)];
    let obj5 = { ref, style: tmp3.iconContainer, children: null };
    if (tmp8) {
      let SoundboardIcon = tmp20Result(18800).SoundboardNewIcon;
    } else {
      SoundboardIcon = tmp20Result(13519).SoundboardIcon;
    }
    const obj6 = { children: null };
    const obj7 = { color };
    tmp20Result = closure_6(SoundboardIcon, obj7);
    obj5.children = tmp20Result;
    obj5 = closure_6(NativeViewDefault, obj5);
    items2[1] = obj5;
    element.children = items2;
    tmp17Result1 = closure_7(tmp17Result1, element);
    element = [tmp17Result1];
    tmp = SoundboardButtonCoachmarkDefault;
    const obj8 = { anchorRef: ref, isVisible: tmp15, channel: stateFromStores, markAsDismissed: tmp16 };
    tmp2 = closure_6(tmp, obj8);
    element[1] = tmp2;
    obj6.children = element;
    closure_7(closure_8, obj6);
    const tmpResult2 = NativeViewDefault;
  }
  const tmp20ResultResult3 = tmp20Result(18798);
}
