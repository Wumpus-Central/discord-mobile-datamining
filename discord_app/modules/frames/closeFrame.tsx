// === Module 13834: closeFrame ===

// Module 13834 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5434 */;
import leaveFrame from "leaveFrame" /* 7840 */;
import closeFramePopoutDefault from "closeFramePopout" /* 13835 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 13836 */;
import FramesStore from "FramesStore" /* 5432 */;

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