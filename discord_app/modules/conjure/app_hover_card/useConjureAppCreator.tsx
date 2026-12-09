// === Module 13826: useConjureAppCreator ===

// Module 13826 (useConjureAppCreator)
import ImagePreload from "ImagePreload" /* 13829 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/useConjureAppCreator.tsx");

export default function useConjureAppCreator(conjureProjectId, arg1, arg2) {
  closure_0 = conjureProjectId;
  importDefault = arg2;
  conjureProjectId = undefined;
  if (conjureProjectId != null) {
    conjureProjectId = conjureProjectId.conjureProjectId;
  }
  if (conjureProjectId == null) {
    conjureProjectId = null;
  }
  const tmp3Result = require("useConjureAppProject")(conjureProjectId, arg1, arg2);
  remixProject = tmp3Result.remixProject;
  const editProject = tmp3Result.editProject;
  const isSettled = tmp3Result.isSettled;
  const tmp6 = require("useConjureProjectOwner")(tmp3Result.project, arg2);
  const owner = tmp6.owner;
  const isSettled2 = tmp6.isSettled;
  let avatarURL;
  if (owner != null) {
    avatarURL = owner.getAvatarURL(arg1, 32);
  }
  items = [arg2, avatarURL];
  const effect = editProject.useEffect(() => {
    let tmp = closure_1;
    if (closure_1) {
      tmp = null != avatarURL;
    }
    if (tmp) {
      ImagePreload.preloadImage(avatarURL);
    }
  }, items);
  const items1 = [owner, remixProject, editProject, conjureProjectId, isSettled, isSettled2];
  return editProject.useMemo(() => ({ creator: owner, remixProject, editProject, isSettled: null != closure_0 && isSettled && isSettled2 }), items1);
};