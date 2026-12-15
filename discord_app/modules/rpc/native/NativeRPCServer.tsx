// === Module 7850: NativeRPCServer ===

// Module 7850 (NativeRPCServer)
import root from "root" /* 7851 */;
import RPCServerDefault from "RPCServer" /* 7852 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default new RPCServerDefault(() => Promise.resolve(root));