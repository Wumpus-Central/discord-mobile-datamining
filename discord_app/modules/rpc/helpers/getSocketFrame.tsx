// === Module 7744: getSocketFrame ===

// Module 7744 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7745 */;
import FramesStore from "FramesStore" /* 5398 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};