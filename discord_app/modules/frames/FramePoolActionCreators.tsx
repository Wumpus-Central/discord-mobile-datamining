// === Module 12320: FramePoolActionCreators ===

// Module 12320 (FramePoolActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/FramePoolActionCreators.tsx");

export function updateFramePoolVisibility(frameId, hidden, arg2) {
  let flag = arg2;
  if (arg2 === undefined) {
    flag = false;
  }
  DispatcherDefault.dispatch({ type: "FRAME_POOL_VISIBILITY_UPDATE", frameId, poolVisibility: hidden, allowHiddenAudio: flag });
}