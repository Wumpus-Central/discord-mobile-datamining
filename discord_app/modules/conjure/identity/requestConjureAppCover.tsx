// discord_app/modules/conjure/identity/requestConjureAppCover.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4462 from "../intl/ConjureUntranslated.messages.js";
import ConjureConnectionStore from "../connection/ConjureConnectionStore.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppCover.tsx");

export default function requestConjureAppCover(arg0) {
  const intl = util.intl;
  return sendUserMessage(arg0, intl.string(_modDef4462.tMXUiV));
}
