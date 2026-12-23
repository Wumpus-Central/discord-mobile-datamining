// === Module 7954: NativeRPCServer ===

// Module 7954 (NativeRPCServer)
import root from "root" /* 7955 */;
import RPCServerDefault from "RPCServer" /* 7956 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default new RPCServerDefault(() => Promise.resolve(root));