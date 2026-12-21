// discord_app/modules/conjure/server_share/conjureMoveProjectBody.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4434 from "../intl/ConjureUntranslated.messages.js";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const canRemixProject = ConjureProjectStore.canRemixProject;
const result = size.fileFinishedImporting("modules/conjure/server_share/conjureMoveProjectBody.tsx");

export default function conjureMoveProjectBody(arg0, onMakeCopy) {
  ({ project, fromServer } = arg0);
  if (null != project) {
    if (canRemixProject(project)) {
      const intl2 = util.intl;
      const obj = { onMakeCopy };
      intl2.format(fromServer ? obj.CYYB01 : obj.Tm08Vx, obj);
      const tmp6 = fromServer ? obj.CYYB01 : obj.Tm08Vx;
    }
  }
  const intl = util.intl;
  const tmp2 = _modDef4434;
  return intl.string(fromServer ? tmp2.ZepqrX : tmp2.V2LFbV);
}
