// === Module 7780: NativeRPCServer ===

// Module 7780 (NativeRPCServer)
import root from "root" /* 7781 */;
import RPCServerDefault from "RPCServer" /* 7782 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default new RPCServerDefault(() => Promise.resolve(root));