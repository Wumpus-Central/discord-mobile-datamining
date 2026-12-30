// === Module 7960: NativeRPCServer ===

// Module 7960 (NativeRPCServer)
import root from "root" /* 7961 */;
import RPCServerDefault from "RPCServer" /* 7962 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default new RPCServerDefault(() => Promise.resolve(root));