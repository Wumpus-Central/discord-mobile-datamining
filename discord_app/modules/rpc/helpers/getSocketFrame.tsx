// === Module 7869: getSocketFrame ===

// Module 7869 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7870 */;
import FramesStore from "FramesStore" /* 5506 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};