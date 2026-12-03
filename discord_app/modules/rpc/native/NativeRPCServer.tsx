// === Module 7689: NativeRPCServer ===

// Module 7689 (NativeRPCServer)
import root from "root" /* 7690 */;
import RPCServerDefault from "RPCServer" /* 7691 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default new RPCServerDefault(() => Promise.resolve(root));