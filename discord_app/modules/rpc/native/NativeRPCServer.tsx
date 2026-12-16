// === Module 7856: NativeRPCServer ===

// Module 7856 (NativeRPCServer)
import root from "root" /* 7857 */;
import RPCServerDefault from "RPCServer" /* 7858 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default new RPCServerDefault(() => Promise.resolve(root));