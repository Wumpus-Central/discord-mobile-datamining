// === Module 7958: getSocketFrame ===

// Module 7958 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7959 */;
import FramesStore from "FramesStore" /* 5579 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};