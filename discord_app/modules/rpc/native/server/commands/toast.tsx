// === Module 16925: toast ===

// Module 16925 (toast)
import Constants from "Constants" /* 1071 */;
import Constants2 from "Constants" /* 6081 */;
import toastUtils from "toastUtils" /* 6115 */;
import validateEmbeddedAppFrame from "validateEmbeddedAppFrame" /* 16844 */;
import socketFrameVisibility from "socketFrameVisibility" /* 16871 */;
import frameToast from "frameToast" /* 16926 */;
import CONTEXT_MENU_ICON_NAMES from "CONTEXT_MENU_ICON_NAMES" /* 16853 */;
import size from "module_2" /* 2 */;

const RPCCommands = Constants.RPCCommands;
let obj = {};
obj[RPCCommands.SHOW_TOAST] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.SHOW_TOAST, {
  scope: Constants2.RPC_EMBEDDED_APP_SCOPE,
  handler(args) {
    ({ message, type } = args.args);
    const result = validateEmbeddedAppFrame.validateEmbeddedAppFeedbackFrame(args.socket);
    ({ frame, iframeId } = result);
    if (obj2.isEmbeddedAppFrameVisible(frame)) {
      if (tmpResult.canShowFrameToast(iframeId)) {
        const obj3 = { text: message, variant: frameToast.FRAME_TOAST_VARIANTS[type] };
        toastUtils.showToast(obj3);
        const tmpResult2 = toastUtils;
      }
      return { shown: false };
    }
    obj2 = socketFrameVisibility;
  }
});
let result = size.fileFinishedImporting("modules/rpc/native/server/commands/toast.tsx");

export default obj;