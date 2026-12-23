// discord_app/modules/conjure/publish/conjurePublishFailure.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4497 from "../intl/ConjureUntranslated.messages.js";
import conjurePublishBlockedReason from "conjurePublishBlockedReason.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const prototype = function ConjurePublishWorkerError() {
  return HermesBuiltin.applyArguments(new.target, new.target);
}.prototype;
class prototype extends Error {}
const result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishFailure.tsx");

export const ConjurePublishWorkerError = prototype;
export function showConjurePublishFailure(showPublishBlocked, message) {
  if (message instanceof Error) {
    message = message.message;
  } else {
    const intl = util.intl;
    message = intl.string(_modDef4497.gMWZeG);
  }
  if (message instanceof prototype) {
    if (message.length > 60) {
      const obj = { body: message };
      showPublishBlocked.showPublishBlocked(
        conjurePublishBlockedReason.ConjurePublishBlockedReason.PUBLISH_FAILED,
        obj,
      );
    }
  }
  showPublishBlocked.showError(message);
}
