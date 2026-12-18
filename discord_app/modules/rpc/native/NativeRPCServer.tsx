// === Module 7884: NativeRPCServer ===

// Module 7884 (NativeRPCServer)
import root from "root" /* 7885 */;
import RPCServerDefault from "RPCServer" /* 7886 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default new RPCServerDefault(() => Promise.resolve(root));