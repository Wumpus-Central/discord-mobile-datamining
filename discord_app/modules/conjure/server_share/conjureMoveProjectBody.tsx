// === Module 19418: conjureMoveProjectBody ===

// Module 19418 (conjureMoveProjectBody)
import util from "util" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5453 */;
import size from "module_2" /* 2 */;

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
};