// === Module 7685: isPostMessageSocket ===

// Module 7685 (isPostMessageSocket)
import Constants from "Constants" /* 5828 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageSocket.tsx");

export default function isPostMessageSocket(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};