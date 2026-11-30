// === Module 7638: getSocketFrame ===

// Module 7638 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7639 */;
import FramesStore from "FramesStore" /* 6937 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};