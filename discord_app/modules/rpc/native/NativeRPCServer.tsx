// === Module 7640: NativeRPCServer ===

// Module 7640 (NativeRPCServer)
import root from "root" /* 7641 */;
import RPCServerDefault from "RPCServer" /* 7642 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default new RPCServerDefault(() => Promise.resolve(root));