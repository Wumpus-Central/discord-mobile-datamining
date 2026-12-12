// === Module 7786: NativeRPCServer ===

// Module 7786 (NativeRPCServer)
import root from "root" /* 7787 */;
import RPCServerDefault from "RPCServer" /* 7788 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default new RPCServerDefault(() => Promise.resolve(root));