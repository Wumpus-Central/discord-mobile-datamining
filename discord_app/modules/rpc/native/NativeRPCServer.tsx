// === Module 7727: NativeRPCServer ===

// Module 7727 (NativeRPCServer)
import root from "root" /* 7728 */;
import RPCServerDefault from "RPCServer" /* 7729 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default new RPCServerDefault(() => Promise.resolve(root));