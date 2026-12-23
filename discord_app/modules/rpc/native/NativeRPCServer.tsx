// === Module 7956: NativeRPCServer ===

// Module 7956 (NativeRPCServer)
import root from "root" /* 7957 */;
import RPCServerDefault from "RPCServer" /* 7958 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default new RPCServerDefault(() => Promise.resolve(root));