// === Module 7686: NativeRPCServer ===

// Module 7686 (NativeRPCServer)
import root from "root" /* 7687 */;
import RPCServerDefault from "RPCServer" /* 7688 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default new RPCServerDefault(() => Promise.resolve(root));