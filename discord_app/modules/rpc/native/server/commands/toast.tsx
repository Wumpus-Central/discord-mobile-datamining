// === Module 16391: toast ===

// Module 16391 (toast)
import Constants from "Constants" /* 1071 */;
import Constants2 from "Constants" /* 5883 */;
import toastUtils from "toastUtils" /* 5917 */;
import validateEmbeddedAppFrameDefault from "validateEmbeddedAppFrame" /* 16312 */;
import socketFrameVisibility from "socketFrameVisibility" /* 16337 */;
import frameToast from "frameToast" /* 16392 */;
import CONTEXT_MENU_ICON_NAMES from "CONTEXT_MENU_ICON_NAMES" /* 16319 */;
import size from "module_2" /* 2 */;

const RPCCommands = Constants.RPCCommands;
let obj = {};
obj[RPCCommands.SHOW_TOAST] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.SHOW_TOAST, {
  scope: Constants2.RPC_EMBEDDED_APP_SCOPE,
  handler(args) {
    ({ message, type } = args.args);
    ({ frame, iframeId } = validateEmbeddedAppFrameDefault(args.socket));
    const tmp2 = validateEmbeddedAppFrameDefault(args.socket);
    if (obj.isEmbeddedAppFrameVisible(frame)) {
      if (tmp3Result.canShowFrameToast(iframeId)) {
        const obj2 = { text: message, variant: frameToast.FRAME_TOAST_VARIANTS[type] };
        toastUtils.showToast(obj2);
        const tmp3Result2 = toastUtils;
      }
      return { shown: false };
    }
    obj = socketFrameVisibility;
  }
});
const result = size.fileFinishedImporting("modules/rpc/native/server/commands/toast.tsx");

export default obj;