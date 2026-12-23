// === Module 7953: isPostMessageSocket ===

// Module 7953 (isPostMessageSocket)
import Constants from "Constants" /* 6081 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageSocket.tsx");

export default function isPostMessageSocket(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};