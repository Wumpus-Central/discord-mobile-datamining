// discord_app/modules/voice_panel/native/dock/useVoicePanelDockContextMenuItems.tsx
import ComponentDispatchUtils from "../../../../utils/ComponentDispatchUtils.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef3501 from "VoicePanelDock.messages.js";
import UserPlusIcon from "../../../../design/components/Icon/native/redesign/generated/UserPlusIcon.tsx";
import ChatIcon from "../../../../design/components/Icon/native/redesign/generated/ChatIcon.tsx";
import SettingsIcon from "../../../../design/components/Icon/native/redesign/generated/SettingsIcon.tsx";
import VideoIcon2 from "../../../../design/components/Icon/native/redesign/generated/VideoIcon.tsx";
import VideoSlashIcon from "../../../../design/components/Icon/native/redesign/generated/VideoSlashIcon.tsx";
import trackVoicePanelTabOpened from "../controls/trackVoicePanelTabOpened.tsx";
import MobilePhoneXIcon from "../../../../design/components/Icon/native/redesign/generated/MobilePhoneXIcon.tsx";
import MobilePhoneShareIcon2 from "../../../../design/components/Icon/native/redesign/generated/MobilePhoneShareIcon.tsx";
import ActivitiesIcon from "../../../../design/components/Icon/native/redesign/generated/ActivitiesIcon.tsx";
import _objectWithoutProperties from "../../../../../_runtime/metro/00109__objectWithoutProperties.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
let closure_3 = ["onPress", "isDestructive"];
const ComponentActions = fn(1071).ComponentActions;
const VoicePanelDockContextMenu = "VoicePanelDockContextMenu";
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/dock/useVoicePanelDockContextMenuItems.tsx");

export default function useVoicePanelDockContextMenuItems(id, arg1) {
  _require = arg1;
  guildId = noop.useContext(guildId(id[3])).guildId;
  id = id.id;
  let tmp = guildId(id[4])(id, closure_7);
  closure_3 = tmp;
  const canInviteMembers = require("useCanInviteMembers").useCanInviteMembers(id);
  const tmp3 = guildId(id[6])(id);
  noop = tmp3;
  let obj = require("useCanInviteMembers");
  const inviteMembersCallback = require("useInviteMembersCallback").useInviteMembersCallback(id);
  const tmp5 = guildId(id[8])(id, closure_7, "dock context menu");
  closure_7 = tmp5;
  const tmp6 = guildId(id[9])(id, closure_7);
  closure_8 = tmp6;
  const isGuildStageVoiceResult = id.isGuildStageVoice();
  const tmp8 = guildId(id[10])(id);
  closure_10 = tmp8;
  let obj2 = require("useInviteMembersCallback");
  const isStageVideoEnabled = require("StageMediaHooks").useIsStageVideoEnabled(id.guild_id);
  items = [arg1];
  const callback = noop.useCallback((arg0) => {
    closure_0();
    const ComponentDispatch = ComponentDispatchUtils.ComponentDispatch;
    ComponentDispatch.dispatch(arg0, {
      source: trackVoicePanelTabOpened.VoicePanelTabAnalyticsSources.DOCK_CONTEXT_MENU,
    });
  }, items);
  let items1 = [tmp, canInviteMembers, tmp3, inviteMembersCallback, , , , , , , , , , , , , , ,];
  ({ isFeatureEnabled: arr2[4], videoBlocked: arr2[5], text: arr2[6], isActive: arr2[7], onPress: arr2[8] } = tmp5);
  ({ videoSupported: arr2[9], videoBlocked: arr2[10], isVideoEnabled: arr2[11], onPress: arr2[12] } = tmp6);
  items1[13] = isGuildStageVoiceResult;
  items1[14] = tmp8;
  items1[15] = isStageVideoEnabled;
  items1[16] = callback;
  items1[17] = guildId;
  items1[18] = id;
  return noop.useMemo(() => {
    let tmp = canInviteMembers;
    if (canInviteMembers) {
      tmp = !closure_5;
    }
    items = [];
    if (tmp) {
      const obj = { label: null, IconComponent: null, action: null };
      const intl = util.intl;
      obj.label = intl.string(util.t["EE+P0H"]);
      obj.IconComponent = UserPlusIcon.UserPlusIcon;
      obj.action = inviteMembersCallback;
      items.push(obj);
    }
    let tmp12 = isGuildStageVoiceResult;
    if (!isGuildStageVoiceResult) {
      const isFeatureEnabled = closure_7.isFeatureEnabled;
      let tmp13 = !isFeatureEnabled;
      if (!isFeatureEnabled) {
        tmp13 = !closure_7.videoBlocked;
      }
      tmp12 = tmp13;
    }
    const items1 = [];
    if (tmp12) {
      let tmp16 = !isGuildStageVoiceResult;
      if (isGuildStageVoiceResult) {
        let tmp17 = closure_10;
        if (closure_10) {
          tmp17 = isStageVideoEnabled;
        }
        tmp16 = tmp17;
      }
      if (tmp16) {
        tmp16 = closure_8.videoSupported || closure_8.videoBlocked;
        const tmp18 = closure_8.videoSupported || closure_8.videoBlocked;
      }
      if (!tmp16) {
        if (!isGuildStageVoiceResult) {
          const obj2 = { label: null, IconComponent: null, action: null };
          const intl3 = util.intl;
          obj2.label = intl3.string(util.t.aeuOoh);
          obj2.IconComponent = ActivitiesIcon.ActivitiesIcon;
          obj2.action = function action() {
            return callback(inviteMembersCallback.VOICE_PANEL_OPEN_APP_LAUNCHER_TAB);
          };
          items1.push(obj2);
        }
        const obj3 = { label: null, IconComponent: null, action: null };
        const intl4 = util.intl;
        obj3.label = intl4.string(util.t["5KxXrK"]);
        obj3.IconComponent = ChatIcon.ChatIcon;
        obj3.action = function action() {
          return callback(inviteMembersCallback.VOICE_PANEL_OPEN_CHAT_TAB);
        };
        items1.push(obj3);
        const obj4 = { label: null, IconComponent: null, action: null };
        const intl5 = util.intl;
        obj4.label = intl5.string(util.t.NiTd0e);
        obj4.IconComponent = SettingsIcon.SettingsIcon;
        obj4.action = function action() {
          return closure_0(id[24]).openVoicePanelSettingsActionSheet(guildId, closure_1_2);
        };
        const items2 = [obj4];
        if (null != closure_3) {
          ({ onPress: onPress3, isDestructive } = closure_3);
          const obj5 = {};
          const merged = Object.assign(_objectWithoutProperties(closure_3, closure_3));
          obj5.action = onPress3;
          let str = "default";
          if (isDestructive) {
            str = "destructive";
          }
          obj5.variant = str;
          items2.push(obj5);
        }
        const items3 = [items, items1, items2];
        return items3.filter((item) => item.length > 0);
      } else {
        let onPress2 = closure_8;
        const intl2 = util.intl;
        const string = intl2.string;
        const tmp23 = _modDef3501;
        if (closure_8.isVideoEnabled) {
          let stringResult = string(tmp23.q0eP6a);
        } else {
          stringResult = string(tmp23.aySLZX);
        }
        let obj6 = { label: stringResult, IconComponent: null, action: null };
        let tmp25Result = dependencyMap;
        if (onPress2.isVideoEnabled) {
          tmp25Result = VideoSlashIcon;
          let VideoIcon = tmp25Result.VideoSlashIcon;
        } else {
          VideoIcon = VideoIcon2.VideoIcon;
        }
        obj6.IconComponent = VideoIcon;
        onPress2 = onPress2.onPress;
        obj6.action = onPress2;
        obj6 = items1.push(obj6);
      }
    } else {
      let obj7 = { label: null, IconComponent: null, action: null };
      let onPress = closure_7;
      obj7.label = closure_7.text;
      let tmp14Result = dependencyMap;
      if (closure_7.isActive) {
        tmp14Result = MobilePhoneXIcon;
        let MobilePhoneShareIcon = tmp14Result.MobilePhoneXIcon;
      } else {
        MobilePhoneShareIcon = MobilePhoneShareIcon2.MobilePhoneShareIcon;
      }
      obj7.IconComponent = MobilePhoneShareIcon;
      onPress = onPress.onPress;
      obj7.action = onPress;
      obj7 = items1.push(obj7);
    }
  }, items1);
}
