// === Module 13917: useCanReportCall ===

// Module 13917 (useCanReportCall)
import RTCConnectionStore from "RTCConnectionStore" /* 5451 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5145 */;

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/in_app_reports/useCanReportCall.tsx");

export default function useCanReportCall(arg0, location) {
  _require = arg0;
  items = [SelectedChannelStore, RTCConnectionStore];
  const items1 = [arg0];
  const stateFromStores = require("initialize").useStateFromStores(items, () => {
    let isConnectedResult = null != guildVoice && guildVoice.isGuildVoice() && null != guildVoice.guild_id;
    if (isConnectedResult) {
      isConnectedResult = SelectedChannelStore.getVoiceChannelId() === guildVoice.id;
    }
    if (isConnectedResult) {
      isConnectedResult = RTCConnectionStore.isConnected();
    }
    return isConnectedResult;
  }, items1);
  const obj = require("initialize");
  return require("IarCallReportingExperiment").useIsIarCallReportingEnabled(location, stateFromStores);
};