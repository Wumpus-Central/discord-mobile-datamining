// === Module 14324: useCanReportCall ===

// Module 14324 (useCanReportCall)
import useIsGuildOwnerDefault from "useIsGuildOwner" /* 14325 */;
import GuildStore from "GuildStore" /* 5262 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5594 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/in_app_reports/useCanReportCall.tsx");

export default function useCanReportCall(arg0, location) {
  _require = arg0;
  items = [GuildStore];
  const items1 = [arg0];
  const stateFromStores = require("initialize").useStateFromStores(items, () => {
    guild_id = undefined;
    if (guild_id != null) {
      guild_id = guild_id.guild_id;
    }
    return GuildStore.getGuild(guild_id);
  }, items1);
  const obj = require("initialize");
  const tmp2 = useIsGuildOwnerDefault(stateFromStores);
  const items2 = [SelectedChannelStore, RTCConnectionStore];
  const items3 = [arg0];
  let stateFromStores1 = require("initialize").useStateFromStores(items2, () => {
    let isConnectedResult = null != guild_id && guild_id.isGuildVoice() && null != guild_id.guild_id;
    if (isConnectedResult) {
      isConnectedResult = SelectedChannelStore.getVoiceChannelId() === guild_id.id;
    }
    if (isConnectedResult) {
      isConnectedResult = RTCConnectionStore.isConnected();
    }
    return isConnectedResult;
  }, items3);
  const obj2 = require("initialize");
  if (stateFromStores1) {
    stateFromStores1 = !tmp2;
  }
  return require("IarCallReportingExperiment").useIsIarCallReportingEnabled(location, stateFromStores1);
};