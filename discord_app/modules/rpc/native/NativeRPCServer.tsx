// === Module 7732: NativeRPCServer ===

// Module 7732 (NativeRPCServer)
import root from "root" /* 7733 */;
import RPCServerDefault from "RPCServer" /* 7734 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default new RPCServerDefault(() => Promise.resolve(root));