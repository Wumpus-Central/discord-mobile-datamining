// === Module 7784: getSocketFrame ===

// Module 7784 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7785 */;
import FramesStore from "FramesStore" /* 5434 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};