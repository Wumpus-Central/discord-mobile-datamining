// === Module 16880: commands/config ===

// Module 16880 (commands/config)
import DispatcherDefault from "Dispatcher" /* 572 */;
import RPCErrorDefault from "RPCError" /* 7962 */;
import isConjureApplicationDefault from "isConjureApplication" /* 11221 */;
import Constants_mod from "Constants" /* 6083 */;
import Constants_mod from "Constants" /* 1071 */;
import CONTEXT_MENU_ICON_NAMES from "CONTEXT_MENU_ICON_NAMES" /* 16865 */;
import size from "module_2" /* 2 */;

let Constants = Constants_mod;
({ TransportTypes: c2, RPC_AUTHENTICATED_SCOPE } = Constants);
let Constants = Constants_mod;
({ RPCCommands, RPCErrors: c3 } = Constants);
const obj = {};
obj[RPCCommands.SET_CONFIG] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.SET_CONFIG, {
  scope: RPC_AUTHENTICATED_SCOPE,
  handler(socket) {
    socket = socket.socket;
    let use_interactive_pip = socket.args.use_interactive_pip;
    if (socket.transport !== constants.POST_MESSAGE) {
      const obj2 = { errorCode: constants2.INVALID_COMMAND };
      const _HermesInternal = HermesInternal;
      const tmp172 = new RPCErrorDefault(obj2, "command not available from \"" + socket.transport + " transport");
      throw tmp172;
    } else if (null == socket.application.id) {
      const obj3 = { errorCode: constants2.INVALID_COMMAND };
      const tmp13 = new RPCErrorDefault(obj3, "invalid application");
      throw tmp13;
    } else {
      if (use_interactive_pip) {
        use_interactive_pip = !isConjureApplicationDefault(socket.application.id);
      }
      const obj4 = { type: "EMBEDDED_ACTIVITY_SET_CONFIG", applicationId: socket.application.id, config: null };
      const obj5 = { useInteractivePIP: use_interactive_pip };
      obj4.config = obj5;
      DispatcherDefault.dispatch(obj4);
      const obj6 = { use_interactive_pip };
      return Promise.resolve(obj6);
    }
  }
});
const result = size.fileFinishedImporting("modules/rpc/server/commands/config.tsx");

export default obj;