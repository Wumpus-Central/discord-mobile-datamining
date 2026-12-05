// discord_app/modules/in_app_reports/useCanReportCall.tsx
import RTCConnectionStore from "../../stores/RTCConnectionStore.tsx";
import SelectedChannelStore from "../../stores/SelectedChannelStore.tsx";

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/in_app_reports/useCanReportCall.tsx");

export default function useCanReportCall(arg0, location) {
  _require = arg0;
  items = [SelectedChannelStore, RTCConnectionStore];
  const items1 = [arg0];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      let isConnectedResult = null != guildVoice && guildVoice.isGuildVoice() && null != guildVoice.guild_id;
      if (isConnectedResult) {
        isConnectedResult = SelectedChannelStore.getVoiceChannelId() === guildVoice.id;
      }
      if (isConnectedResult) {
        isConnectedResult = RTCConnectionStore.isConnected();
      }
      return isConnectedResult;
    },
    items1,
  );
  const obj = require("initialize");
  return require("IarCallReportingExperiment").useIsIarCallReportingEnabled(location, stateFromStores);
}
