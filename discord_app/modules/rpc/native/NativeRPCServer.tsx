// === Module 7754: NativeRPCServer ===

// Module 7754 (NativeRPCServer)
import root from "root" /* 7755 */;
import RPCServerDefault from "RPCServer" /* 7756 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default new RPCServerDefault(() => Promise.resolve(root));