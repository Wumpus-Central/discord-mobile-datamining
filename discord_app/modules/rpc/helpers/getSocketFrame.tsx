// === Module 7684: getSocketFrame ===

// Module 7684 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7685 */;
import FramesStore from "FramesStore" /* 5346 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};