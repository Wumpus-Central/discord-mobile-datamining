// discord_app/modules/rpc/helpers/socketFrameVisibility.tsx
import isPostMessageSocketDefault from "isPostMessageSocket.tsx";
import RPCErrorDefault from "../RPCError.tsx";
import FramesStore from "../../frames/FramesStore.tsx";

const RPCErrors = fn(1071).RPCErrors;
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/helpers/socketFrameVisibility.tsx");

export function isEmbeddedAppFrameVisible(frame) {
  let isFrameVisibleResult = null == frame;
  if (!isFrameVisibleResult) {
    isFrameVisibleResult = FramesStore.isFrameVisible(frame.id);
  }
  return isFrameVisibleResult;
}
export function isSocketFrameVisible(socket) {
  const tmp = isPostMessageSocketDefault(socket);
  let tmp2 = !tmp;
  if (tmp) {
    const frameByIframeId = FramesStore.getFrameByIframeId(socket.source.iframeId);
    tmp2 = null == frameByIframeId || FramesStore.isFrameVisible(frameByIframeId.id);
    const tmp5 = null == frameByIframeId || FramesStore.isFrameVisible(frameByIframeId.id);
  }
  return tmp2;
}
export function validateSocketFrameVisible(socket) {
  const tmp3 = isPostMessageSocketDefault(socket);
  let tmp4 = !tmp3;
  if (tmp3) {
    const frameByIframeId = FramesStore.getFrameByIframeId(socket.source.iframeId);
    tmp4 = null == frameByIframeId || FramesStore.isFrameVisible(frameByIframeId.id);
    const tmp7 = null == frameByIframeId || FramesStore.isFrameVisible(frameByIframeId.id);
  }
  if (!tmp4) {
    const obj2 = { errorCode: RPCErrors.INVALID_COMMAND };
    const tmp12 = new RPCErrorDefault(obj2, "Command not available while the app is not visible");
    throw tmp12;
  }
}
