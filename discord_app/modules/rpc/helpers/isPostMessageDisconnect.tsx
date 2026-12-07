// === Module 16389: isPostMessageDisconnect ===

// Module 16389 (isPostMessageDisconnect)
import Constants from "Constants" /* 5866 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageDisconnect.tsx");

export default function isPostMessageDisconnect(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};