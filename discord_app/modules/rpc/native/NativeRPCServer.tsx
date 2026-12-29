// === Module 7958: NativeRPCServer ===

// Module 7958 (NativeRPCServer)
import root from "root" /* 7959 */;
import RPCServerDefault from "RPCServer" /* 7960 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default new RPCServerDefault(() => Promise.resolve(root));