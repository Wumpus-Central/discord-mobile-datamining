// === Module 11047: conjurePublishFailure ===

// Module 11047 (conjurePublishFailure)
import util from "util" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import conjurePublishBlockedReason from "conjurePublishBlockedReason" /* 11048 */;
import size from "module_2" /* 2 */;

const prototype = function ConjurePublishWorkerError() {
  return HermesBuiltin.applyArguments(new.target, new.target);
}.prototype;
class prototype extends Error {
}
const result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishFailure.tsx");

export const ConjurePublishWorkerError = prototype;
export function showConjurePublishFailure(showPublishBlocked, message) {
  if (message instanceof Error) {
    message = message.message;
  } else {
    const intl = util.intl;
    message = intl.string(_modDef4499.gMWZeG);
  }
  if (message instanceof prototype) {
    if (message.length > 60) {
      const obj = { body: message };
      showPublishBlocked.showPublishBlocked(conjurePublishBlockedReason.ConjurePublishBlockedReason.PUBLISH_FAILED, obj);
    }
  }
  showPublishBlocked.showError(message);
}