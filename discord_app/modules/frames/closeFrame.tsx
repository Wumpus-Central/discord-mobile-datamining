// === Module 13594: closeFrame ===

// Module 13594 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5348 */;
import leaveFrame from "leaveFrame" /* 7745 */;
import closeFramePopoutDefault from "closeFramePopout" /* 13595 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 13596 */;
import FramesStore from "FramesStore" /* 5346 */;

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