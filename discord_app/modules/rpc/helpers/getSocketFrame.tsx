// === Module 7687: getSocketFrame ===

// Module 7687 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7688 */;
import FramesStore from "FramesStore" /* 5349 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};