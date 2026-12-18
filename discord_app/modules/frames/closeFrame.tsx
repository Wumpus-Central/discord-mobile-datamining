// === Module 14043: closeFrame ===

// Module 14043 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5510 */;
import leaveFrame from "leaveFrame" /* 7951 */;
import closeFramePopoutDefault from "closeFramePopout" /* 14044 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 14045 */;
import FramesStore from "FramesStore" /* 5508 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/frames/closeFrame.tsx");

export default function closeFrame(arg0) {
  const frame = FramesStore.getFrame(arg0);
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