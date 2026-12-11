// === Module 7779: isPostMessageSocket ===

// Module 7779 (isPostMessageSocket)
import Constants from "Constants" /* 5917 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageSocket.tsx");

export default function isPostMessageSocket(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};