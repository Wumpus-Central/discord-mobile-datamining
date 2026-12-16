// === Module 21215: AVErrorStreamSoundshareFailed ===

// Module 21215 (AVErrorStreamSoundshareFailed)
import AVError from "AVError" /* 5717 */;
import StreamKeyUtils from "StreamKeyUtils" /* 5892 */;
import AVErrorContext from "AVErrorContext" /* 21207 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5891 */;
import HookErrorStore from "HookErrorStore" /* 6005 */;

require = fn;
const MediaEngineHookTypes = fn(1071).MediaEngineHookTypes;
const size = fn(2);
const result = size.fileFinishedImporting("modules/errors/av_errors/definitions/AVErrorStreamSoundshareFailed.tsx");

export const AVErrorStreamSoundshareFailedDefinition = {
  getActiveErrors() {
    const currentUserActiveStream = ApplicationStreamingStore.getCurrentUserActiveStream();
    let tmp2;
    if (null != currentUserActiveStream) {
      if (null != HookErrorStore.getHookError(MediaEngineHookTypes.SOUND)) {
        const obj = { type: AVError.AVError.STREAM_SOUNDSHARE_FAILED };
        const obj2 = AVErrorContext;
        const merged = Object.assign(obj2.getStreamErrorContext(StreamKeyUtils.encodeStreamKey(currentUserActiveStream)));
        items = [obj];
        tmp2 = items;
      }
    }
    return tmp2;
  },
  makeErrorContextKey(streamKey) {
    return "" + streamKey.streamKey + ":" + streamKey.mediaSessionId;
  }
};