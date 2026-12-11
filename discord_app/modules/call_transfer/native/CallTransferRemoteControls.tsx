// discord_app/modules/call_transfer/native/CallTransferRemoteControls.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import HapticUtils from "../../haptics/HapticUtils.native.tsx";
import UserPlusIcon from "../../../design/components/Icon/native/redesign/generated/UserPlusIcon.tsx";
import ChatIcon from "../../../design/components/Icon/native/redesign/generated/ChatIcon.tsx";
import PhoneHangUpIcon from "../../../design/components/Icon/native/redesign/generated/PhoneHangUpIcon.tsx";
import CallsUtils from "../../voice_calls/native/CallsUtils.tsx";
import HeadphonesSlashIcon from "../../../design/components/Icon/native/redesign/generated/HeadphonesSlashIcon.tsx";
import ContextMenuConstants from "../../../design/components/ContextMenu/native/ContextMenuConstants.native.tsx";
import SoundboardIcon from "../../../design/components/Icon/native/redesign/generated/SoundboardIcon.tsx";
import HeadphonesIcon2 from "../../../design/components/Icon/native/redesign/generated/HeadphonesIcon.tsx";
import useIsVoiceChannelFullDefault from "../../voice_calls/useIsVoiceChannelFull.tsx";
import canChannelUseSoundboardDefault from "../../soundboard/canChannelUseSoundboard.tsx";
import useDockBoxShadowDefault from "../../voice_panel/native/dock/useDockBoxShadow.tsx";
import CallTransferActionCreators from "../CallTransferActionCreators.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import VoiceStateStore from "../../../stores/VoiceStateStore.tsx";
import CallTransferStore from "../CallTransferStore.tsx";

require = fn;
function CallTransferRemoteMuteButton(arg0) {
  ({ channel, sessionId } = arg0);
  ({ onExpand, onContextMenuOpen: importDefault } = arg0);
  serverMute = undefined;
  let name;
  function handlePress() {
    if (serverMute) {
      CallsUtils.showServerMuteAlert();
      const tmpResult = CallsUtils;
    } else {
      const HapticFeedbackTypes = HapticUtils.HapticFeedbackTypes;
      const result = HapticUtils.triggerHapticFeedback(
        selfMute ? HapticFeedbackTypes.TOGGLE_ON : HapticFeedbackTypes.TOGGLE_OFF,
      );
      const tmpResult2 = HapticUtils;
      const obj = { selfMute: !selfMute, selfDeaf: false };
      CallTransferActionCreators.setRemoteVoiceState(sessionId, obj);
    }
  }
  dependencyMap = closure_11();
  noop = useDockBoxShadowDefault(sessionId(575).Shadow.SHADOW_LOW);
  closure_129_0 = sessionId;
  items = [serverMute, name];
  let items1 = [sessionId];
  const stateFromStoresObject = sessionId(504).useStateFromStoresObject(
    items,
    () => {
      const voiceStateForSession = VoiceStateStore.getVoiceStateForSession(AuthenticationStore.getId(), sessionId);
      let flag;
      if (voiceStateForSession != null) {
        flag = voiceStateForSession.selfDeaf;
      }
      if (flag == null) {
        flag = false;
      }
      const obj = { selfDeaf: flag, selfMute: null, serverMute: null };
      if (!flag) {
        let flag2;
        if (voiceStateForSession != null) {
          flag2 = voiceStateForSession.selfMute;
        }
        if (flag2 == null) {
          flag2 = false;
        }
        flag = flag2;
      }
      obj.selfMute = flag;
      let flag3;
      if (voiceStateForSession != null) {
        flag3 = voiceStateForSession.mute;
      }
      if (flag3 == null) {
        flag3 = false;
      }
      obj.serverMute = flag3;
      return obj;
    },
    items1,
  );
  const selfMute = stateFromStoresObject.selfMute;
  ({ selfDeaf, serverMute } = stateFromStoresObject);
  let tmp6 = selfMute;
  if (!selfMute) {
    tmp6 = serverMute;
  }
  serverMute = tmp6;
  let obj = sessionId(504);
  name = sessionId(18787).useTransferDevice(sessionId).name;
  closure_130_0 = channel;
  closure_130_1 = sessionId;
  closure_130_2 = selfMute;
  closure_130_3 = selfDeaf;
  closure_130_4 = onExpand;
  const id = channel.id;
  const tmp4Result = sessionId(18787);
  const canInviteMembers = sessionId(18750).useCanInviteMembers(id);
  closure_130_5 = canInviteMembers;
  const tmp8 = useIsVoiceChannelFullDefault(channel);
  closure_130_6 = tmp8;
  const tmp4Result3 = sessionId(18750);
  const inviteMembersCallback = sessionId(18751).useInviteMembersCallback(id);
  closure_130_7 = inviteMembersCallback;
  let items2 = [canInviteMembers, channel, onExpand, tmp8, inviteMembersCallback, selfDeaf, selfMute, sessionId];
  const memo = noop.useMemo(() => {
    let tmp = serverMute;
    if (serverMute) {
      tmp = !serverMute;
    }
    items = [];
    if (tmp) {
      let obj = { label: null, IconComponent: null, action: null };
      const intl = util.intl;
      obj.label = intl.string(util.t["EE+P0H"]);
      obj.IconComponent = UserPlusIcon.UserPlusIcon;
      obj.action = name;
      items.push(obj);
    }
    const intl2 = util.intl;
    const string = intl2.string;
    const t = util.t;
    if (disabled) {
      let stringResult = string(t["2US872"]);
    } else {
      stringResult = string(t.wjcRFX);
    }
    let obj2 = { label: stringResult, IconComponent: null, action: null };
    if (disabled) {
      let HeadphonesIcon = HeadphonesSlashIcon.HeadphonesSlashIcon;
    } else {
      HeadphonesIcon = HeadphonesIcon2.HeadphonesIcon;
    }
    obj2.IconComponent = HeadphonesIcon;
    obj2.action = function action() {
      const HapticFeedbackTypes = sessionId(selfMute[19]).HapticFeedbackTypes;
      const result = sessionId(selfMute[19]).triggerHapticFeedback(
        boxShadow ? HapticFeedbackTypes.TOGGLE_ON : HapticFeedbackTypes.TOGGLE_OFF,
      );
      const obj = sessionId(selfMute[19]);
      if (boxShadow) {
        let obj2 = { selfMute: false, selfDeaf: false };
      } else {
        obj2 = { selfMute, selfDeaf: true };
      }
      sessionId(selfMute[20]).setRemoteVoiceState(closure_1_1, obj2);
      const tmpResult = sessionId(selfMute[20]);
    };
    const items1 = [obj2];
    const obj3 = { label: null, IconComponent: null, action: null };
    const intl3 = util.intl;
    obj3.label = intl3.string(util.t["5KxXrK"]);
    obj3.IconComponent = ChatIcon.ChatIcon;
    obj3.action = function action() {
      closure_1_4();
      const ComponentDispatch = sessionId(selfMute[22]).ComponentDispatch;
      ComponentDispatch.dispatch(constants.VOICE_PANEL_OPEN_CHAT_TAB, {
        source: sessionId(selfMute[23]).VoicePanelTabAnalyticsSources.DOCK_CONTEXT_MENU,
      });
    };
    items1[1] = obj3;
    if (canChannelUseSoundboardDefault(sessionId)) {
      const obj4 = { label: null, subLabel: null, IconComponent: null, disabled: null, action: null };
      const intl4 = util.intl;
      obj4.label = intl4.string(util.t.ABjMWI);
      let stringResult1;
      if (disabled) {
        const intl5 = util.intl;
        stringResult1 = intl5.string(util.t.X1lQli);
      }
      obj4.subLabel = stringResult1;
      obj4.IconComponent = SoundboardIcon.SoundboardIcon;
      obj4.disabled = disabled;
      obj4.action = function action() {
        const obj = sessionId(selfMute[26]);
        return obj.showSoundboardSoundPickerActionSheet({
          channel,
          analyticsSource: sessionId(selfMute[27]).SoundboardButtonLocation.VOICE_PANEL_DOCK,
          startExpanded: false,
        });
      };
      items1.push(obj4);
    }
    const items2 = [items, items1];
    const obj5 = { label: null, IconComponent: null, variant: "destructive", action: null };
    const intl6 = util.intl;
    obj5.label = intl6.string(util.t["6vrfgt"]);
    obj5.IconComponent = PhoneHangUpIcon.PhoneHangUpIcon;
    obj5.action = function action() {
      return sessionId(selfMute[20]).disconnectRemoteCall(closure_1_1);
    };
    const items3 = [obj5];
    items2[2] = items3;
    return items2.filter((item) => item.length > 0);
  }, items2);
  return jsx(sessionId(10045).ContextMenu, {
    items: memo,
    triggerOnLongPress: true,
    disableGesture: true,
    align: "above",
    children(onLongPress) {
      onLongPress = onLongPress.onLongPress;
      const obj = { ref: onLongPress.ref, style: null, collapsable: false, children: null };
      items = [button.button, { boxShadow }];
      obj.style = items;
      ({ accessibilityActions, onAccessibilityAction } = onLongPress);
      const intl = sessionId(button[15]).intl;
      const string = intl.string;
      const t = sessionId(button[15]).t;
      if (serverMute) {
        let stringResult = string(t.YqAjXy);
      } else {
        stringResult = string(t.w4m945);
      }
      const obj3 = {
        accessibilityLabel: stringResult,
        accessibilityHint: null,
        accessibilityRole: "togglebutton",
        accessibilityState: null,
        accessibilityActions: null,
        onAccessibilityAction: null,
        variant: "secondary",
        size: "sm",
        icon: null,
        onPress: null,
        onLongPress: null,
      };
      const intl2 = sessionId(button[15]).intl;
      obj3.accessibilityHint = intl2.formatToPlainString(require("../CallTransfer.messages.js").KFXuiR, {
        deviceName: name,
      });
      obj3.accessibilityState = { checked: serverMute };
      obj3.accessibilityActions = accessibilityActions;
      obj3.onAccessibilityAction = onAccessibilityAction;
      if (serverMute) {
        const obj5 = { size: "sm", color: require("native").colors.ICON_FEEDBACK_CRITICAL };
        let tmp7Result = jsx(sessionId(button[35]).MicrophoneDenyIcon, {
          size: "sm",
          color: require("native").colors.ICON_FEEDBACK_CRITICAL,
        });
      } else if (selfMute) {
        const obj6 = { size: "sm", color: require("native").colors.ICON_FEEDBACK_CRITICAL };
        tmp7Result = jsx(sessionId(button[36]).MicrophoneSlashIcon, {
          size: "sm",
          color: require("native").colors.ICON_FEEDBACK_CRITICAL,
        });
      } else {
        tmp7Result = require("../../../../_runtime/metro/12648__.js");
      }
      obj3.icon = tmp7Result;
      obj3.onPress = handlePress;
      obj3.onLongPress = function onLongPress(arg0) {
        const result = HapticUtils.triggerHapticFeedback(ContextMenuConstants.CONTEXT_MENU_OPEN_HAPTIC);
        importDefault();
        if (onLongPress != null) {
          tmp3(arg0);
        }
      };
      obj.children = jsx(sessionId(button[33]).IconButton, {
        accessibilityLabel: stringResult,
        accessibilityHint: null,
        accessibilityRole: "togglebutton",
        accessibilityState: null,
        accessibilityActions: null,
        onAccessibilityAction: null,
        variant: "secondary",
        size: "sm",
        icon: null,
        onPress: null,
        onLongPress: null,
      });
      return (
        <selfMute ref={onLongPress.ref} style={null} collapsable={false}>
          {null}
        </selfMute>
      );
    },
  });
}
const View = fn(17).View;
const ComponentActions = fn(1071).ComponentActions;
const jsx = fn(21).jsx;
const createStyles = fn(5242);
let obj2 = { button: { borderRadius: nativeDefault.modules.button.BORDER_RADIUS } };
let closure_11 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/call_transfer/native/CallTransferRemoteControls.tsx");

export function CallTransferRemoteControls(channelId) {
  channelId = channelId.channelId;
  const sessionId = channelId.sessionId;
  closure_129_0 = sessionId;
  ({ onExpand, onContextMenuOpen } = channelId);
  const CallTransferExperiment = channelId(11699).CallTransferExperiment;
  let remoteControls = CallTransferExperiment.useConfig(
    { location: "CallTransferRemoteControls" },
    channelId(11699).NO_EXPOSURE,
  ).remoteControls;
  items = [CallTransferStore];
  const items1 = [sessionId];
  if (remoteControls) {
    remoteControls = obj.useStateFromStores(items, () => CallTransferStore.supportsRemoteControls(channelId), items1);
  }
  obj = channelId(504);
  const items2 = [ChannelStore];
  const items3 = [channelId];
  const stateFromStores = channelId(504).useStateFromStores(items2, () => ChannelStore.getChannel(channelId), items3);
  let tmp4 = null;
  if (remoteControls) {
    tmp4 = null;
    if (null != stateFromStores) {
      const obj2 = { channel: stateFromStores, sessionId, onExpand, onContextMenuOpen };
      tmp4 = (
        <CallTransferRemoteMuteButton
          channel={stateFromStores}
          sessionId={sessionId}
          onExpand={onExpand}
          onContextMenuOpen={onContextMenuOpen}
        />
      );
    }
  }
  return tmp4;
}
