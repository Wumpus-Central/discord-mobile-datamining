// === Module 7756: NativeRPCServer ===

// Module 7756 (NativeRPCServer)
import root from "root" /* 7757 */;
import RPCServerDefault from "RPCServer" /* 7758 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default new RPCServerDefault(() => Promise.resolve(root));