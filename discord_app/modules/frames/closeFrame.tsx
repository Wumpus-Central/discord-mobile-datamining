// === Module 14274: closeFrame ===

// Module 14274 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5579 */;
import leaveFrame from "leaveFrame" /* 8021 */;
import closeFramePopoutDefault from "closeFramePopout" /* 14275 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 14276 */;
import FramesStore from "FramesStore" /* 5577 */;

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