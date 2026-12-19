// discord_app/modules/rpc/native/server/commands/toast.tsx
import Constants from "../../../../../Constants.tsx";
import Constants2 from "../../../Constants.tsx";
import toastUtils from "../../../../../design/mana/components/Toast/toastUtils.native.tsx";
import validateEmbeddedAppFrame from "../../../helpers/validateEmbeddedAppFrame.tsx";
import socketFrameVisibility from "../../../helpers/socketFrameVisibility.tsx";
import frameToast from "../../../helpers/frameToast.tsx";
import CONTEXT_MENU_ICON_NAMES from "../../../../../../discord_common/js/packages/rpc-schema/rpc-schema.tsx";
import size from "../../../../../../_runtime/metro/00002__.js";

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
  },
});
let result = size.fileFinishedImporting("modules/rpc/native/server/commands/toast.tsx");

export default obj;
