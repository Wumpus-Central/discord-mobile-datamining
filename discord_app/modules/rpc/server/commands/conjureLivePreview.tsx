// === Module 16913: conjureLivePreview ===

// Module 16913 (conjureLivePreview)
import Constants2 from "Constants" /* 1071 */;
import conjureLiveRelaunch from "conjureLiveRelaunch" /* 11053 */;
import validateConjureAppFrameDefault from "validateConjureAppFrame" /* 16846 */;
import Constants from "Constants" /* 6081 */;
import CONTEXT_MENU_ICON_NAMES from "CONTEXT_MENU_ICON_NAMES" /* 16853 */;
import size from "module_2" /* 2 */;

({ RPC_AUTHENTICATED_SCOPE, RPC_EMBEDDED_APP_SCOPE, RPC_SCOPE_CONFIG } = Constants);
const RPCCommands = Constants2.RPCCommands;
const items = [RPC_EMBEDDED_APP_SCOPE, RPC_AUTHENTICATED_SCOPE];
let obj = {};
obj[RPCCommands.RELAUNCH_FRAME] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.RELAUNCH_FRAME, {
  scope: { [RPC_SCOPE_CONFIG.ANY]: items },
  handler(socket) {
    const obj = { relaunched: conjureLiveRelaunch.relaunchAppFramesForBuild(validateConjureAppFrameDefault(socket.socket).frame.applicationId, socket.args.build) };
    return obj;
  }
});
const result = size.fileFinishedImporting("modules/rpc/server/commands/conjureLivePreview.tsx");

export default obj;