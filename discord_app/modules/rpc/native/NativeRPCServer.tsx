// === Module 7785: NativeRPCServer ===

// Module 7785 (NativeRPCServer)
import root from "root" /* 7786 */;
import RPCServerDefault from "RPCServer" /* 7787 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default new RPCServerDefault(() => Promise.resolve(root));