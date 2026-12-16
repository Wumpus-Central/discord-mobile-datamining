// discord_app/modules/conjure/linked_apps/askConjureToConnectApp.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4451 from "../intl/ConjureUntranslated.messages.js";
import conjureComposerPrefill2 from "../chat/conjureComposerPrefill.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/conjure/linked_apps/askConjureToConnectApp.tsx");

export default function askConjureToConnectApp(projectId) {
  const intl = util.intl;
  const conjureComposerPrefill = conjureComposerPrefill2.requestConjureComposerPrefill(
    projectId,
    intl.string(_modDef4451.Lzc5tO),
  );
}
