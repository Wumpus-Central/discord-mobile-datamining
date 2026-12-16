// discord_app/modules/media_viewer/native/MediaViewerChannelMediaExperiment.tsx
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const obj = {
  name: "2026-12-media-viewer-channel-media",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: null,
};
const obj2 = { 1: null };
obj2[1] = { enabled: true };
obj.variations = obj2;
const config = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/media_viewer/native/MediaViewerChannelMediaExperiment.tsx");

export function getIsMediaViewerChannelMediaEnabled(handleMessagesTapImage) {
  return config.getConfig({ location: handleMessagesTapImage }).enabled;
}
