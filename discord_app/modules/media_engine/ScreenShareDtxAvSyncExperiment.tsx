// discord_app/modules/media_engine/ScreenShareDtxAvSyncExperiment.tsx
import ApexExperiment from "../experiments/apex/index.tsx";
import size from "../../../_runtime/metro/00002__.js";

const defaultConfig = { dtxEnabled: false, avSyncDisabled: false };
let config = ApexExperiment.createApexExperiment({
  name: "2026-12-screen-share-dtx-av-sync",
  kind: "guild",
  defaultConfig,
  variations: {
    0: { dtxEnabled: false, avSyncDisabled: false },
    1: { dtxEnabled: true, avSyncDisabled: false },
    2: { dtxEnabled: true, avSyncDisabled: true },
    3: { dtxEnabled: false, avSyncDisabled: true },
  },
});
const result = size.fileFinishedImporting("modules/media_engine/ScreenShareDtxAvSyncExperiment.tsx");

export function getScreenShareDtxAvSyncConfig(guildId, RTCConnection) {
  if (null == guildId) {
    config = obj;
  } else {
    obj = { guildId, location: RTCConnection };
    config = config.getConfig(obj);
  }
  return config;
}
