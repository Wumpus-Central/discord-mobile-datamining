// === Module 7746: NativeRPCServer ===

// Module 7746 (NativeRPCServer)
import root from "root" /* 7747 */;
import RPCServerDefault from "RPCServer" /* 7748 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default new RPCServerDefault(() => Promise.resolve(root));