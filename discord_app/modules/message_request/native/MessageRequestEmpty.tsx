// === Module 20236: MessageRequestEmpty ===

// Module 20236 (MessageRequestEmpty)
import native from "native" /* 1189 */;
import PendingIllustration from "PendingIllustration" /* 20237 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/message_request/native/MessageRequestEmpty.tsx");

export default function MessageRequestEmpty(body) {
  return jsx(native.EmptyState, { Illustration: PendingIllustration.PendingIllustration, body: body.bodyText });
};