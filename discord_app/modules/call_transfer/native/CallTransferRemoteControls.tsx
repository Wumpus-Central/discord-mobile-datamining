// discord_app/modules/call_transfer/native/CallTransferRemoteControls.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import _modDef1662 from "../../../../_runtime/metro/01662__.js";
import _modDef3651 from "../CallTransfer.messages.js";
import UserSettingsProtoActionCreators from "../../user_settings/UserSettingsProtoActionCreators.tsx";
import actions_AlertActionCreatorsDefault from "../../../actions/native/AlertActionCreators.tsx";
import HapticUtils from "../../haptics/HapticUtils.native.tsx";
import _modDef6125 from "../../../../_runtime/metro/06125__.js";
import _modDef6940 from "../../../../_runtime/metro/06940__.js";
import Card from "../../../design/components/Card/native/Card.native.tsx";
import useStateFromSharedValueDefault from "../../reanimated/native/useStateFromSharedValue.tsx";
import _modDef9314 from "../../../../_runtime/metro/09314__.js";
import CallsUtils from "../../voice_calls/native/CallsUtils.tsx";
import SoundboardActionCreators from "../../soundboard/SoundboardActionCreators.tsx";
import _modDef13973 from "../../../../_runtime/metro/13973__.js";
import useIsVoiceChannelFullDefault from "../../voice_calls/useIsVoiceChannelFull.tsx";
import CallTransferActionCreators from "../CallTransferActionCreators.tsx";
import useSoundboardConfig from "../../voice_panel/native/hooks/useSoundboardConfig.tsx";
import soundboard_SoundboardActionCreators from "../../soundboard/native/SoundboardActionCreators.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import VoiceStateStore from "../../../stores/VoiceStateStore.tsx";
import CallTransferStore from "../CallTransferStore.tsx";

const require = globalThis.__r;

require = fn;
function ToggleKey(pressed) {
  pressed = pressed.pressed;
  ({ label, hint, IconComponent, onPress } = pressed);
  const obj = {
    variant: "control-secondary",
    border: "control-secondary",
    padding: "none",
    radius: 12,
    style: closure_12().toggleKey,
    accessibilityRole: "togglebutton",
    accessibilityLabel: label,
    accessibilityHint: hint,
    accessibilityState: { checked: pressed },
    onPress,
    children: null,
  };
  colors = nativeDefault.colors;
  obj.children = refs(IconComponent, { size: "md", color: pressed ? colors.ICON_VOICE_MUTED : colors.ICON_DEFAULT });
  return refs(Card.Card, obj);
}
const View = fn(17).View;
const ComponentActions = fn(1071).ComponentActions;
const VoicePanelModes = fn(12117).VoicePanelModes;
const VoicePanelDockConstants = fn(12141);
({ DOCK_TILE_SIZE, DOCK_GAP, DOCK_PADDING_TOP, DOCK_ROW_HEIGHT } = VoicePanelDockConstants);
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  drawer: { paddingTop: DOCK_PADDING_TOP, paddingBottom: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_16 },
  dockRow: { flexDirection: "row", alignItems: "center", gap: DOCK_GAP, height: DOCK_ROW_HEIGHT },
  tile: { width: DOCK_TILE_SIZE, height: DOCK_TILE_SIZE, alignItems: "center", justifyContent: "center" },
  identity: { flexGrow: 1, flexShrink: 1, justifyContent: "center" },
  toggleKey: { flexGrow: 1, flexBasis: 0, height: 72, alignItems: "center", justifyContent: "center" },
};
let closure_12 = createStyles.createStyles(obj2);
let closure_14 = {
  code: "(function CallTransferRemoteControlsTsx1(){let[safeArea,dockRowInset]=this.__closure;const{left:left,right:right}=safeArea.get();return{paddingLeft:left+dockRowInset.get(),paddingRight:right+dockRowInset.get()};})",
};
let closure_15 = {
  code: "(function CallTransferRemoteControlsTsx2(){let[safeArea,isRemoteDrawerShown,dockSheetWidth,dockRowInset]=this.__closure;const{left:left,right:right}=safeArea.get();return{opacity:isRemoteDrawerShown.get()?1:0,width:dockSheetWidth.get()-left-right-2*dockRowInset.get()};})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/call_transfer/native/CallTransferRemoteControls.tsx");

export function CallTransferRemoteControls(channel) {
  channel = channel.channel;
  _require = channel;
  let sessionId = channel.sessionId;
  importDefault = sessionId;
  noop = undefined;
  let flag2;
  let flag3;
  let flag4;
  let flag5;
  let name;
  c9 = undefined;
  closure_10 = undefined;
  const tmp = closure_12();
  const canChannelUseSoundboard = require("canChannelUseSoundboard").useCanChannelUseSoundboard(channel);
  let obj = require("canChannelUseSoundboard");
  const canInviteMembers = require("useCanInviteMembers").useCanInviteMembers(channel.id);
  let obj2 = require("useCanInviteMembers");
  const tmp7 = useIsVoiceChannelFullDefault(channel);
  dependencyMap = require("useInviteMembersCallback").useInviteMembersCallback(channel.id);
  let obj3 = require("useInviteMembersCallback");
  items = [flag3, flag4];
  const items1 = [sessionId];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => VoiceStateStore.getVoiceStateForSession(AuthenticationStore.getId(), c1),
    items1,
  );
  let flag;
  if (stateFromStores != null) {
    flag = stateFromStores.selfDeaf;
  }
  if (flag == null) {
    flag = false;
  }
  noop = flag;
  let tmp9 = flag;
  if (!flag) {
    flag2 = undefined;
    if (stateFromStores != null) {
      flag2 = stateFromStores.selfMute;
    }
    if (flag2 == null) {
      flag2 = false;
    }
    tmp9 = flag2;
  }
  flag2 = tmp9;
  flag3 = undefined;
  if (stateFromStores != null) {
    flag3 = stateFromStores.mute;
  }
  if (flag3 == null) {
    flag3 = false;
  }
  flag4 = undefined;
  if (stateFromStores != null) {
    flag4 = stateFromStores.deaf;
  }
  if (flag4 == null) {
    flag4 = false;
  }
  flag5 = undefined;
  if (stateFromStores != null) {
    flag5 = stateFromStores.suppress;
  }
  if (flag5 == null) {
    flag5 = false;
  }
  let tmp10 = flag;
  if (!flag) {
    tmp10 = flag4;
  }
  let obj4 = require("initialize");
  const transferDevice = require("CallTransferDevices").useTransferDevice(sessionId);
  name = transferDevice.name;
  let intl = tmp2(1114).intl;
  const formatToPlainStringResult = intl.formatToPlainString(_modDef3651.uWHJZf, { deviceName: name });
  const context = noop.useContext(tmp6(12116));
  ({ setMode: c9, safeArea, dockRowInset, isRemoteDrawerShown, dockSheetWidth } = context);
  let obj6 = noop;
  const tmp2Result = require("CallTransferDevices");
  const items2 = [closure_14, safeArea, dockRowInset];
  _require = undefined;
  importDefault = undefined;
  [tmp14, tmp15, tmp16] = items2;
  class CallTransferRemoteControlsTsx1 {
    constructor() {
      value = closure_0.get();
      obj = { paddingLeft: left + closure_1.get(), paddingRight: right + closure_1.get() };
      ({ left, right } = value);
      return obj;
    }
  }
  const items3 = [tmp15, tmp16];
  CallTransferRemoteControlsTsx1.__closure = items3;
  CallTransferRemoteControlsTsx1.__workletHash = 11492732023771;
  CallTransferRemoteControlsTsx1.__initData = tmp14;
  const animatedStyle = require("../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    CallTransferRemoteControlsTsx1,
  );
  const tmp2Result5 = require("../../../../_runtime/metro/01662__.js");
  const items4 = [closure_15, safeArea, isRemoteDrawerShown, dockSheetWidth, dockRowInset];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  [tmp18, tmp19, tmp20, tmp21, tmp22] = items4;
  class CallTransferRemoteControlsTsx2 {
    constructor() {
      value = closure_0.get();
      ({ left, right } = value);
      num = 0;
      if (closure_1.get()) {
        num = 1;
      }
      obj = { opacity: num, width: null };
      diff = closure_2.get() - left - right;
      obj.width = diff - 2 * closure_3.get();
      return obj;
    }
  }
  const items5 = [tmp19, tmp20, tmp21, tmp22];
  CallTransferRemoteControlsTsx2.__closure = items5;
  CallTransferRemoteControlsTsx2.__workletHash = 14813752744504;
  CallTransferRemoteControlsTsx2.__initData = tmp18;
  const animatedStyle1 = require("../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    CallTransferRemoteControlsTsx2,
  );
  const tmp24 = useStateFromSharedValueDefault(isRemoteDrawerShown);
  closure_10 = tmp24;
  const items6 = [tmp24, sessionId];
  const effect = obj6.useEffect(() => {
    if (closure_10) {
      const result = CallTransferActionCreators.queryRemoteDeviceInfo(c1);
    }
  }, items6);
  const tmp2Result6 = require("../../../../_runtime/metro/01662__.js");
  const sharedValue = require("../../../../_runtime/metro/01662__.js").useSharedValue(1);
  let obj5 = { style: null, children: null };
  const items7 = [tmp.drawer, animatedStyle];
  obj5.style = items7;
  const obj7 = { style: null, children: null };
  const items8 = [tmp.dockRow, animatedStyle1];
  obj7.style = items8;
  const tmp2Result7 = require("../../../../_runtime/metro/01662__.js");
  const items9 = [
    closure_10(flag2, {
      style: tmp.tile,
      children: closure_10(require("VoicePanelDockStatusViews").DockChannelIcon, { streaming: false }),
    }),
    ,
  ];
  const obj9 = { style: tmp.identity, children: null };
  const obj10 = { status: null };
  const obj8 = {
    style: tmp.tile,
    children: closure_10(require("VoicePanelDockStatusViews").DockChannelIcon, { streaming: false }),
  };
  obj10.status = require("CallTransferDock").getHeldCallStatus(name, transferDevice.glyph);
  obj9.children = closure_10(require("VoicePanelDockStatusDisplay").TransferStatusText, obj10);
  items9[1] = closure_10(flag2, obj9);
  items9[2] = closure_10(require("CallTransferDock").CallTransferButton, { channelId: channel.id, sessionId });
  obj7.children = items9;
  const items10 = [closure_11(_modDef1662.View, obj7)];
  const obj12 = { spacing: nativeDefault.space.PX_8, children: null };
  const obj13 = { direction: "horizontal", spacing: nativeDefault.space.PX_8, children: null };
  const obj14 = { label: null, hint: null, pressed: null, IconComponent: null, onPress: null };
  let intl2 = tmp2(1114).intl;
  obj14.label = intl2.string(require("util").t.w4m945);
  obj14.hint = formatToPlainStringResult;
  let tmp30 = tmp9;
  if (!tmp9) {
    tmp30 = flag3;
  }
  if (!tmp30) {
    tmp30 = flag5;
  }
  obj14.pressed = tmp30;
  if (flag3) {
    let MicrophoneSlashIcon = tmp2(9520).MicrophoneDenyIcon;
  } else {
    if (!tmp9) {
      if (!flag5) {
        MicrophoneSlashIcon = tmp2(13138).MicrophoneIcon;
      }
    }
    MicrophoneSlashIcon = tmp2(9522).MicrophoneSlashIcon;
  }
  obj14.IconComponent = MicrophoneSlashIcon;
  obj14.onPress = function toggleMute() {
    if (flag3) {
      let showServerMuteAlertResult = CallsUtils.showServerMuteAlert();
    } else if (flag5) {
      showServerMuteAlertResult = CallsUtils.showSuppressedAlert();
    } else {
      if (CallTransferStore.isMicUnavailable(c1)) {
        if (flag2) {
          if (!c3) {
            const obj2 = { title: null, body: null, hideActionSheet: false };
            const intl = util.intl;
            obj2.title = intl.string(_modDef3651["V0Q/qS"]);
            const intl2 = util.intl;
            const obj3 = { deviceName: name };
            obj2.body = intl2.formatToPlainString(_modDef3651.SW6Qfb, obj3);
            showServerMuteAlertResult = actions_AlertActionCreatorsDefault.show(obj2);
          }
        }
      }
      let tmp19 = HapticUtils;
      let setRemoteVoiceState = tmp19.triggerHapticFeedback;
      const HapticFeedbackTypes = HapticUtils.HapticFeedbackTypes;
      setRemoteVoiceState(flag2 ? HapticFeedbackTypes.TOGGLE_ON : HapticFeedbackTypes.TOGGLE_OFF);
      tmp19 = CallTransferActionCreators;
      setRemoteVoiceState = tmp19.setRemoteVoiceState;
      const obj4 = { selfMute: null, selfDeaf: false };
      const tmp18 = !flag2;
      obj4.selfMute = tmp18;
      setRemoteVoiceState(c1, obj4);
    }
    return showServerMuteAlertResult;
  };
  const items11 = [closure_10(ToggleKey, obj14)];
  const obj15 = { label: null, hint: null, pressed: null, IconComponent: null, onPress: null };
  const intl3 = tmp2(1114).intl;
  obj15.label = intl3.string(require("util").t.wjcRFX);
  obj15.hint = formatToPlainStringResult;
  obj15.pressed = tmp10;
  if (flag4) {
    let HeadphonesIcon = tmp2(9516).HeadphonesDenyIcon;
  } else if (flag) {
    HeadphonesIcon = tmp2(9518).HeadphonesSlashIcon;
  } else {
    HeadphonesIcon = tmp2(13974).HeadphonesIcon;
  }
  obj15.IconComponent = HeadphonesIcon;
  obj15.onPress = function toggleDeafen() {
    if (flag4) {
      return CallsUtils.showServerDeafenAlert();
    } else {
      const HapticFeedbackTypes = HapticUtils.HapticFeedbackTypes;
      const result = HapticUtils.triggerHapticFeedback(
        c3 ? HapticFeedbackTypes.TOGGLE_ON : HapticFeedbackTypes.TOGGLE_OFF,
      );
      const tmpResult2 = HapticUtils;
      const obj = { selfMute: flag2, selfDeaf: !c3 };
      CallTransferActionCreators.setRemoteVoiceState(c1, obj);
    }
  };
  items11[1] = closure_10(ToggleKey, obj15);
  obj13.children = items11;
  const items12 = [closure_11(require("Stack/Stack").Stack, obj13)];
  const obj16 = { direction: "horizontal", spacing: nativeDefault.space.PX_8, children: null };
  const obj17 = {
    grow: true,
    variant: "secondary",
    text: null,
    collapseText: null,
    icon: null,
    disabled: null,
    accessibilityHint: null,
    onPress: null,
  };
  const intl4 = tmp2(1114).intl;
  obj17.text = intl4.string(require("util").t.ABjMWI);
  obj17.collapseText = sharedValue;
  obj17.icon = _modDef13973;
  let tmp31 = !canChannelUseSoundboard;
  if (canChannelUseSoundboard) {
    tmp31 = tmp10;
  }
  if (!tmp31) {
    tmp31 = flag3;
  }
  if (!tmp31) {
    tmp31 = flag5;
  }
  obj17.disabled = tmp31;
  let stringResult = formatToPlainStringResult;
  if (tmp10) {
    const intl5 = tmp2(1114).intl;
    stringResult = intl5.string(tmp2(1114).t.X1lQli);
  }
  obj17.accessibilityHint = stringResult;
  obj17.onPress = function openSoundboard() {
    _undefined4(VoicePanelModes.PIP);
    let result = SoundboardActionCreators.maybeFetchSoundboardSounds();
    const FrecencyUserSettingsActionCreators = UserSettingsProtoActionCreators.FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
    let obj2 = soundboard_SoundboardActionCreators;
    let result1 = obj2.openSoundboardSoundPickerActionSheet({
      channel,
      analyticsSource: useSoundboardConfig.SoundboardButtonLocation.VOICE_PANEL_DOCK,
      startExpanded: false,
      onPressSound(arg0) {
        const dockedCall = c0(dependencyMap[43]).getDockedCall(channel.id);
        let sessionId;
        if (dockedCall != null) {
          sessionId = dockedCall.sessionId;
        }
        if (sessionId === _undefined) {
          const result = c0(dependencyMap[33]).triggerHapticFeedback(
            c0(dependencyMap[33]).HapticFeedbackTypes.IMPACT_LIGHT,
          );
          const tmpResult = c0(dependencyMap[33]);
          const result1 = c0(dependencyMap[23]).playRemoteSoundboardSound(tmp5, arg0);
          const tmpResult2 = c0(dependencyMap[23]);
          const obj3 = { text: null, icon: null };
          const intl = c0(dependencyMap[18]).intl;
          const obj4 = { deviceName };
          obj3.text = intl.formatToPlainString(c1(dependencyMap[19]).byMXNS, obj4);
          obj3.icon = c0(dependencyMap[46]).SoundboardIcon;
          c1(dependencyMap[45]).open("CALL_TRANSFER_SOUNDBOARD_SENT", obj3);
          const obj5 = c1(dependencyMap[45]);
        } else {
          c1(dependencyMap[44]).hideActionSheet();
          const obj2 = c1(dependencyMap[44]);
        }
        const obj = c0(dependencyMap[43]);
      },
    });
  };
  const items13 = [closure_10(require("components/Button/Button").Button, obj17), , ,];
  const obj18 = { grow: true, variant: "secondary", text: null, collapseText: null, icon: null, onPress: null };
  const intl6 = tmp2(1114).intl;
  obj18.text = intl6.string(require("util").t["5KxXrK"]);
  obj18.collapseText = sharedValue;
  obj18.icon = _modDef6940;
  obj18.onPress = function openChat() {
    const ComponentDispatch = channel(_undefined2[48]).ComponentDispatch;
    ComponentDispatch.dispatch(name.VOICE_PANEL_OPEN_CHAT_TAB, {
      source: channel(_undefined2[49]).VoicePanelTabAnalyticsSources.REMOTE_CONTROLS,
    });
  };
  items13[1] = closure_10(require("components/Button/Button").Button, obj18);
  const obj19 = {
    grow: true,
    variant: "secondary",
    text: null,
    collapseText: null,
    icon: null,
    disabled: null,
    onPress: null,
  };
  const intl7 = tmp2(1114).intl;
  obj19.text = intl7.string(require("util").t["EE+P0H"]);
  obj19.collapseText = sharedValue;
  obj19.icon = _modDef6125;
  let tmp33 = !canInviteMembers;
  if (canInviteMembers) {
    tmp33 = tmp7;
  }
  obj19.disabled = tmp33;
  obj19.onPress = function inviteMembers() {
    _undefined4(VoicePanelModes.PIP);
    _undefined2();
  };
  items13[2] = closure_10(require("components/Button/Button").Button, obj19);
  const obj20 = {
    grow: true,
    variant: "destructive",
    text: null,
    collapseText: null,
    icon: null,
    accessibilityHint: null,
    onPress: null,
  };
  const intl8 = tmp2(1114).intl;
  obj20.text = intl8.string(require("util").t["6vrfgt"]);
  obj20.collapseText = sharedValue;
  obj20.icon = _modDef9314;
  obj20.accessibilityHint = formatToPlainStringResult;
  obj20.onPress = function disconnect() {
    _undefined4(VoicePanelModes.PIP);
    CallTransferActionCreators.disconnectRemoteCall(c1);
  };
  items13[3] = closure_10(require("components/Button/Button").Button, obj20);
  obj16.children = items13;
  items12[1] = closure_11(require("Stack/Stack").Stack, obj16);
  obj12.children = items12;
  items10[1] = closure_11(require("Stack/Stack").Stack, obj12);
  obj5.children = items10;
  return closure_11(_modDef1662.View, obj5);
}
