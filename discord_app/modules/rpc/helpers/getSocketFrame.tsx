// === Module 7783: getSocketFrame ===

// Module 7783 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7784 */;
import FramesStore from "FramesStore" /* 5436 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};