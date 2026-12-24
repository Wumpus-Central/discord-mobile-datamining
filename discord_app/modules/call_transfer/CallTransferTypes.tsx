// discord_app/modules/call_transfer/CallTransferTypes.tsx
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/call_transfer/CallTransferTypes.tsx");

export const CallTransferCommandTypes = {
  WATCHED_STREAM_QUERY: "WATCHED_STREAM_QUERY",
  WATCHED_STREAM_STATE: "WATCHED_STREAM_STATE",
  DEVICE_INFO_QUERY: "DEVICE_INFO_QUERY",
  DEVICE_INFO_STATE: "DEVICE_INFO_STATE",
  VOICE_STATE_UPDATE: "VOICE_STATE_UPDATE",
  DISCONNECT: "DISCONNECT",
  SOUNDBOARD_PLAY: "SOUNDBOARD_PLAY",
};
export const TRANSFER_DEVICE_FORM_FACTORS = ["phone", "tablet", "laptop", "desktop", "browser"];
export const TRANSFER_DEVICE_PLATFORMS = ["ios", "android", "mac", "windows", "linux", "web", "other"];
