// === Module 7952: getSocketFrame ===

// Module 7952 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7953 */;
import FramesStore from "FramesStore" /* 5577 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};