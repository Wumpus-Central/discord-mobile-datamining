// === Module 7956: isPostMessageSocket ===

// Module 7956 (isPostMessageSocket)
import Constants from "Constants" /* 6083 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageSocket.tsx");

export default function isPostMessageSocket(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};