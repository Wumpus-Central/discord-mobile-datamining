// discord_app/modules/voice_panel/native/dock/VoicePanelDockControls.tsx
import native from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import HapticUtils from "../../../haptics/HapticUtils.native.tsx";
import ButtonHooks from "../../../../design/components/Button/native/ButtonHooks.native.tsx";
import SelectedChannelActionCreatorsDefault from "../../../../actions/SelectedChannelActionCreators.tsx";
import IconButton from "../../../../design/components/Button/native/IconButton.native.tsx";
import IndicatorDot from "../../../../design/components/IndicatorDot/native/IndicatorDot.native.tsx";
import _modDef9069 from "../../../../../_runtime/metro/09069__.js";
import VoicePanelStateContextDefault from "../VoicePanelStateContext.tsx";
import VoiceActionUtils from "../../../video_calls/native/VoiceActionUtils.tsx";
import _modDef13340 from "../../../../../_runtime/metro/13340__.js";
import useDockBoxShadowDefault from "useDockBoxShadow.tsx";
import SoundboardNewSoundsBadgeMobileExperiment from "../../../soundboard/native/SoundboardNewSoundsBadgeMobileExperiment.tsx";
import useSoundboardConfig from "../hooks/useSoundboardConfig.tsx";
import VoicePanelDockPTTButtonDefault from "VoicePanelDockPTTButton.tsx";
import VoicePanelDockButtonRimDefault from "VoicePanelDockButtonRim.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../../stores/ChannelStore.tsx";
import MediaEngineStore from "../../../../stores/MediaEngineStore.tsx";
import VoicePanelStore from "../../VoicePanelStore.tsx";

const nativeDefault = native;
const useSoundboardConfigDefault = useSoundboardConfig;

require = fn;
function DockMuteButton(channelId) {
  channelId = channelId.channelId;
  let mute;
  let onPress;
  items = [ChannelStore];
  const stateFromStores = channelId(onPress[10]).useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  const obj = channelId(onPress[10]);
  const muteHandler = channelId(onPress[11]).createMuteHandler(mute(onPress[12])(stateFromStores));
  mute = muteHandler.mute;
  onPress = muteHandler.onPress;
  const dominantMuteState = muteHandler.dominantMuteState;
  const obj2 = channelId(onPress[11]);
  colors = mute(onPress[9]).colors;
  const token = channelId(onPress[13]).useToken(mute ? colors.STATUS_DANGER : colors.CONTROL_SECONDARY_TEXT_DEFAULT);
  const items1 = [dominantMuteState, mute, onPress];
  const callback = dominantMuteState.useCallback(() => {
    if (tmp4) {
      onPress();
    } else {
      const HapticFeedbackTypes = HapticUtils.HapticFeedbackTypes;
      const result = HapticUtils.triggerHapticFeedback(
        mute ? HapticFeedbackTypes.TOGGLE_ON : HapticFeedbackTypes.TOGGLE_OFF,
      );
      const tmp2Result = HapticUtils;
    }
    tmp4 =
      dominantMuteState !== VoiceActionUtils.DominantMuteState.NONE &&
      dominantMuteState !== VoiceActionUtils.DominantMuteState.SELF_MUTE;
  }, items1);
  const intl = tmp(tmp2[16]).intl;
  const string = intl.string;
  const t = tmp(tmp2[16]).t;
  if (mute) {
    let stringResult = string(t.YqAjXy);
  } else {
    stringResult = string(t.w4m945);
  }
  const obj4 = {
    accessibilityLabel: stringResult,
    accessibilityRole: "togglebutton",
    accessibilityState: { checked: mute },
    variant: "secondary",
    size: "sm",
    icon: null,
    onPress: null,
  };
  if (dominantMuteState === channelId(onPress[11]).DominantMuteState.SERVER_MUTE) {
    let MicrophoneIcon = tmp(tmp2[17]).MicrophoneDenyIcon;
  } else if (mute) {
    MicrophoneIcon = tmp(tmp2[18]).MicrophoneSlashIcon;
  } else {
    MicrophoneIcon = tmp(tmp2[19]).MicrophoneIcon;
  }
  obj4.icon = closure_9(MicrophoneIcon, { size: "sm", color: token });
  obj4.onPress = callback;
  return closure_9(channelId(onPress[15]).IconButton, obj4);
}
function DockHangUpButton(channelId) {
  channelId = channelId.channelId;
  items = [channelId];
  const callback = noop.useCallback(() => {
    SelectedChannelActionCreatorsDefault.disconnect();
    state = VoicePanelStore.getState();
    state.closeChannel(channelId);
  }, items);
  const obj = { accessibilityLabel: null, variant: "critical-primary", size: "sm", icon: null, onPress: null };
  const intl = channelId(1113).intl;
  obj.accessibilityLabel = intl.string(channelId(1113).t["6vrfgt"]);
  obj.icon = _modDef9069;
  obj.onPress = callback;
  return closure_9(channelId(8069).IconButton, obj);
}
function DockSoundboardButton(disabled) {
  disabled = disabled.disabled;
  ({ channelId, onPress, disabledAccessibilityHint } = disabled);
  const tmp = closure_11();
  const iconSizeStyles = ButtonHooks.useIconSizeStyles("sm", true);
  let tmp8Result =
    SoundboardNewSoundsBadgeMobileExperiment.useShowSoundboardNewSoundsDotMobile(
      channelId,
      "VoicePanelDockSoundboardButton",
    ) && !disabled;
  const obj3 = { style: tmp.soundboardButton, children: null };
  const intl = util.intl;
  const string = intl.string;
  const t = util.t;
  if (tmp8Result) {
    let stringResult = string(t.D923q4);
  } else {
    stringResult = string(t.ABjMWI);
  }
  items = [
    React6(IconButton.IconButton, {
      accessibilityLabel: stringResult,
      variant: "secondary",
      size: "sm",
      icon: _modDef13340,
      onPress,
      disabled,
      accessibilityHint: disabledAccessibilityHint,
    }),
  ];
  if (tmp8Result) {
    const obj5 = { style: null, pointerEvents: "none", children: null };
    const items1 = [tmp.newSoundsDotBox, iconSizeStyles];
    obj5.style = items1;
    obj5.children = React6(IndicatorDot.IndicatorDot, { size: "sm" });
    tmp8Result = React6(View, obj5);
  }
  items[1] = tmp8Result;
  obj3.children = items;
  return refs(View, obj3);
}
const View = fn(17).View;
const InputModes = fn(1071).InputModes;
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const createStyles = fn(5218);
let obj = {
  actions: { flexDirection: "row", alignItems: "center", gap: fn(11520).DOCK_GAP },
  buttonShadow: { borderRadius: nativeDefault.modules.button.BORDER_RADIUS },
  soundboardButton: { justifyContent: "center", alignItems: "center" },
  newSoundsDotBox: { position: "absolute", justifyContent: "flex-end", alignItems: "flex-end", direction: "ltr" },
};
let closure_11 = createStyles.createStyles(obj);
let obj3 = { borderRadius: nativeDefault.modules.button.BORDER_RADIUS };
const size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/dock/VoicePanelDockControls.tsx");

export default noop.memo(function VoicePanelDockControls(measureGlowOffset) {
  measureGlowOffset = measureGlowOffset.measureGlowOffset;
  const tmp = closure_11();
  const channelId = noop.useContext(VoicePanelStateContextDefault).channelId;
  const tmp4Result = useDockBoxShadowDefault(native.Shadow.SHADOW_LOW);
  const tmp6Result = useSoundboardConfigDefault(
    channelId,
    useSoundboardConfig.SoundboardButtonLocation.VOICE_PANEL_DOCK,
  );
  items = [MediaEngineStore];
  const obj2 = { style: tmp.actions, children: null };
  if (obj.useStateFromStores(items, () => mode.getMode() === constants.PUSH_TO_TALK)) {
    const obj3 = { measureGlowOffset };
    let tmp10Result = React6(VoicePanelDockPTTButtonDefault, obj3);
    let tmp14 = React6;
  } else {
    const obj4 = { measureGlowOffset, hideWhilePressed: true, style: null, children: null };
    const items1 = [tmp.buttonShadow];
    const obj5 = { boxShadow: tmp4Result };
    items1[1] = obj5;
    obj4.style = items1;
    const obj6 = { channelId };
    obj4.children = React6(DockMuteButton, obj6);
    tmp10Result = React6(VoicePanelDockButtonRimDefault, obj4);
    tmp14 = React6;
    const tmp2Result = VoicePanelDockButtonRimDefault;
  }
  const items2 = [tmp10Result, ,];
  let tmp14Result = null;
  if (tmp6Result.visible) {
    const obj7 = { measureGlowOffset, hideWhilePressed: !tmp6Result.disabled, style: null, children: null };
    const items3 = [tmp.buttonShadow];
    const obj8 = { boxShadow: tmp4Result };
    items3[1] = obj8;
    obj7.style = items3;
    const obj10 = { channelId, onPress: null, disabled: null, disabledAccessibilityHint: null };
    ({
      handlePress: obj9.onPress,
      disabled: obj9.disabled,
      disabledAccessibilityHint: obj9.disabledAccessibilityHint,
    } = tmp6Result);
    obj7.children = tmp14(DockSoundboardButton, obj10);
    tmp14Result = tmp14(VoicePanelDockButtonRimDefault, obj7);
    const tmp2Result2 = VoicePanelDockButtonRimDefault;
  }
  items2[1] = tmp14Result;
  const obj19 = { style: null, children: tmp14(DockHangUpButton, { channelId }) };
  const items4 = [tmp.buttonShadow, { boxShadow: tmp4Result }];
  obj19.style = items4;
  items2[2] = tmp14(View, obj19);
  obj2.children = items2;
  return refs(View, obj2);
});
