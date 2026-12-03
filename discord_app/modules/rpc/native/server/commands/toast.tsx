// === Module 16099: toast ===

// Module 16099 (toast)
import Constants from "Constants" /* 1071 */;
import Constants2 from "Constants" /* 5828 */;
import toastUtils from "toastUtils" /* 5860 */;
import validateEmbeddedAppFrameDefault from "validateEmbeddedAppFrame" /* 16021 */;
import frameToast from "frameToast" /* 16100 */;
import CONTEXT_MENU_ICON_NAMES from "CONTEXT_MENU_ICON_NAMES" /* 16028 */;
import size from "module_2" /* 2 */;

const RPCCommands = Constants.RPCCommands;
const obj = {};
obj[RPCCommands.SHOW_TOAST] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.SHOW_TOAST, {
  scope: Constants2.RPC_EMBEDDED_APP_SCOPE,
  handler(args) {
    ({ message, type } = args.args);
    if (obj.canShowFrameToast(validateEmbeddedAppFrameDefault(args.socket).iframeId)) {
      const obj2 = { text: message, variant: frameToast.FRAME_TOAST_VARIANTS[type] };
      toastUtils.showToast(obj2);
      let obj3 = { shown: true };
      const tmp2Result = toastUtils;
    } else {
      obj3 = { shown: false };
    }
    return obj3;
  }
});
const result = size.fileFinishedImporting("modules/rpc/native/server/commands/toast.tsx");

export default obj;