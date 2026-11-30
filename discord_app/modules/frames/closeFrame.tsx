// === Module 11517: closeFrame ===

// Module 11517 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5688 */;
import leaveFrame from "leaveFrame" /* 7692 */;
import closeFramePopoutDefault from "closeFramePopout" /* 11518 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 11519 */;
import FramesStore from "FramesStore" /* 6937 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/frames/closeFrame.tsx");

export default function closeFrame(frameId) {
  const frame = FramesStore.getFrame(frameId);
  if (null != frame) {
    closeFramePopoutDefault(frame.id);
    if (frame.surface.type !== EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL) {
      leaveFrame.leaveFrame(frame.id);
      const tmp7Result = leaveFrame;
    } else {
      VoiceChannelAppActionCreators.closeVoiceChannelApp(frame.surface.channelId);
      const tmp7Result2 = VoiceChannelAppActionCreators;
    }
  }
};