// === Module 18720: useGuardedVoiceJoin ===

// Module 18720 (useGuardedVoiceJoin)
import useAlertStore from "useAlertStore" /* 5647 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6037 */;
import StageChannelModalActionCreators from "StageChannelModalActionCreators" /* 7957 */;
import VoicePanelSpoilerAlert from "VoicePanelSpoilerAlert" /* 15071 */;
import CallTransferActionCreators from "CallTransferActionCreators" /* 18722 */;
import VoicePanelNoJoinPermissionsAlert from "VoicePanelNoJoinPermissionsAlert" /* 18723 */;
import VoicePanelMaxCapacityAlert from "VoicePanelMaxCapacityAlert" /* 18726 */;
import VoicePanelNsfwAlert from "VoicePanelNsfwAlert" /* 18727 */;
import noop from "module_19" /* 19 */;
import ChannelStore from "ChannelStore" /* 5053 */;

const require = globalThis.__r;
const VoicePanelSpoilerAlertDefault = VoicePanelSpoilerAlert;
const VoicePanelNoJoinPermissionsAlertDefault = VoicePanelNoJoinPermissionsAlert;
const VoicePanelMaxCapacityAlertDefault = VoicePanelMaxCapacityAlert;
const VoicePanelNsfwAlertDefault = VoicePanelNsfwAlert;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/hooks/useGuardedVoiceJoin.tsx");

export default function useGuardedVoiceJoin(channelId, arg1) {
  _require = channelId;
  importDefault = arg1;
  const tmp2 = require("useCanConnect")(channelId);
  canConnect = tmp2.canConnect;
  let isAtMaxCapacity = tmp2.isAtMaxCapacity;
  guildId = guildId.useContext(require("VoicePanelStateContext")).guildId;
  items = [stateFromStores];
  const items1 = [channelId];
  stateFromStores = require("initialize").useStateFromStores(items, () => ChannelStore.getChannel(closure_0), items1);
  let obj2 = require("initialize");
  const isHeldElsewhere = require("CallTransferDockedCall").useIsHeldElsewhere(channelId);
  if (isAtMaxCapacity) {
    let isGuildStageVoiceResult;
    if (stateFromStores != null) {
      isGuildStageVoiceResult = stateFromStores.isGuildStageVoice();
    }
    isAtMaxCapacity = !isGuildStageVoiceResult;
  }
  let obj4 = require("CallTransferDockedCall");
  let isChannelContentGated = require("AgeGateUtils").useIsChannelContentGated(stateFromStores);
  if (isChannelContentGated) {
    isChannelContentGated = null != guildId;
  }
  const tmp3Result = require("AgeGateUtils");
  let isChannelSpoilerGated = require("SpoilerChannelUtils").useIsChannelSpoilerGated(stateFromStores);
  if (isChannelSpoilerGated) {
    isChannelSpoilerGated = null != guildId;
  }
  const items2 = [stateFromStores, channelId, isHeldElsewhere, arg1];
  const onConnect = obj.useCallback(() => {
    let isGuildStageVoiceResult;
    if (stateFromStores != null) {
      isGuildStageVoiceResult = stateFromStores.isGuildStageVoice();
    }
    if (isGuildStageVoiceResult) {
      StageChannelModalActionCreators.connectAndOpen(stateFromStores);
    } else {
      if (isHeldElsewhere) {
        const result = CallTransferActionCreators.carryOverOtherDeviceCallState(closure_0);
        if (closure_1 != null) {
          closure_1();
        }
      }
      const voiceChannel = SelectedChannelActionCreatorsDefault.selectVoiceChannel(closure_0);
    }
  }, items2);
  const items3 = [canConnect, isAtMaxCapacity, channelId, isChannelContentGated, isChannelSpoilerGated, guildId, onConnect];
  return guildId.useCallback(() => {
    if (canConnect) {
      if (!isAtMaxCapacity) {
        if (!isChannelContentGated) {
          if (!isChannelSpoilerGated) {
            onConnect();
          }
        }
      }
    }
    if (canConnect) {
      if (isAtMaxCapacity) {
        const obj3 = { channelId };
        useAlertStore.openAlert(VoicePanelMaxCapacityAlert.VOICE_PANEL_MAX_CAPACITY_KEY, jsx(VoicePanelMaxCapacityAlertDefault, { channelId }));
      } else if (isChannelContentGated) {
        const obj5 = { guildId, onConnect };
        useAlertStore.openAlert(VoicePanelNsfwAlert.VOICE_PANEL_NSFW_KEY, jsx(VoicePanelNsfwAlertDefault, { guildId, onConnect }));
      } else if (isChannelSpoilerGated) {
        const obj7 = { channelId, onConnect };
        useAlertStore.openAlert(VoicePanelSpoilerAlert.VOICE_PANEL_SPOILER_KEY, jsx(VoicePanelSpoilerAlertDefault, { channelId, onConnect }));
      }
    } else {
      useAlertStore.openAlert(VoicePanelNoJoinPermissionsAlert.VOICE_PANEL_NO_JOIN_PERMS_KEY, jsx(VoicePanelNoJoinPermissionsAlertDefault, {}));
    }
  }, items3);
};