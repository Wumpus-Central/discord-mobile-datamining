// discord_app/modules/rpc/server/commands/confirmModal.tsx
import Constants from "../../../../Constants.tsx";
import Constants2 from "../../Constants.tsx";
import validateEmbeddedAppFrameDefault from "../../helpers/validateEmbeddedAppFrame.tsx";
import createSocketGateDefault from "../../helpers/createSocketGate.tsx";
import CONTEXT_MENU_ICON_NAMES from "../../../../../discord_common/js/packages/rpc-schema/rpc-schema.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const RPCCommands = Constants.RPCCommands;
let closure_3 = createSocketGateDefault({ cooldownMs: 0 });
let obj = {};
obj[RPCCommands.SHOW_CONFIRM_MODAL] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.SHOW_CONFIRM_MODAL, {
  scope: Constants2.RPC_EMBEDDED_APP_SCOPE,
  handler(arg0) {
    ({ socket, args } = arg0);
    let type = args.type;
    ({ title: importDefault, body: dependencyMap, confirm_text: closure_3, cancel_text: closure_4 } = args);
    c6 = undefined;
    let tmp = validateEmbeddedAppFrameDefault(socket);
    const iframeId = tmp.iframeId;
    if (obj.isEmbeddedAppFrameVisible(tmp.frame)) {
      const tryAcquireResult = confirmText.tryAcquire(socket);
      c6 = tryAcquireResult;
      if (null != tryAcquireResult) {
        const promise = new Promise((fn) => {
          type = fn;
          title = false;
          if (!obj.openFrameConfirmModal(obj2)) {
            if (!title) {
              title = true;
              _undefined();
              fn("confirm" === tmp ? { confirmed: false } : { acknowledged: false });
            }
          }
          obj = type(body[6]);
          obj2 = {
            iframeId,
            type,
            title,
            body,
            confirmText,
            cancelText,
            onSettle: function settle(confirmed) {
              if (!c1) {
                c1 = true;
                c6();
                if ("confirm" === type) {
                  const obj2 = { confirmed };
                  let obj = obj2;
                } else {
                  obj = { acknowledged: confirmed };
                }
                closure_0(obj);
              }
            },
          };
          tmp = type;
        });
        return promise;
      }
    } else {
      return "confirm" === type ? { confirmed: false } : { acknowledged: false };
    }
    obj = type(16397);
  },
});
const result = size.fileFinishedImporting("modules/rpc/server/commands/confirmModal.tsx");

export default obj;
