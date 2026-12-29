// === Module 7956: getSocketFrame ===

// Module 7956 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7957 */;
import FramesStore from "FramesStore" /* 5579 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};