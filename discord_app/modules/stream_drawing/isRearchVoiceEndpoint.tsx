// discord_app/modules/stream_drawing/isRearchVoiceEndpoint.tsx
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/stream_drawing/isRearchVoiceEndpoint.tsx");

export function isRearchVoiceEndpoint(endpoint) {
  if (null == endpoint) {
    return false;
  } else {
    try {
      const _URL = URL;
      const uRL = new URL(endpoint);
      return "enam" === uRL.hostname.split(".")[0];
    } catch (err) {
      return false;
    }
  }
}
