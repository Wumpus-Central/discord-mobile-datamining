// === Module 7871: NativeRPCServer ===

// Module 7871 (NativeRPCServer)
import root from "root" /* 7872 */;
import RPCServerDefault from "RPCServer" /* 7873 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default new RPCServerDefault(() => Promise.resolve(root));