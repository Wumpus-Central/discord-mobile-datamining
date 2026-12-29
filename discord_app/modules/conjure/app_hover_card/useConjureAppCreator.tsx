// discord_app/modules/conjure/app_hover_card/useConjureAppCreator.tsx
import ImagePreload from "../../image/ImagePreload.native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/useConjureAppCreator.tsx");

export default function useConjureAppCreator(conjureProjectId, arg1, isConjureMobileEnabled) {
  closure_0 = conjureProjectId;
  importDefault = isConjureMobileEnabled;
  conjureProjectId = undefined;
  if (conjureProjectId != null) {
    conjureProjectId = conjureProjectId.conjureProjectId;
  }
  if (conjureProjectId == null) {
    conjureProjectId = null;
  }
  const tmp3Result = require("useConjureAppProject")(conjureProjectId, arg1, isConjureMobileEnabled);
  project = tmp3Result.project;
  const remixProject = tmp3Result.remixProject;
  const editProject = tmp3Result.editProject;
  const isSettled = tmp3Result.isSettled;
  const tmp6 = require("useConjureProjectOwner")(project, isConjureMobileEnabled);
  const owner = tmp6.owner;
  let originalOwner = tmp6.originalOwner;
  let tmp7 = null;
  if (undefined !== originalOwner) {
    tmp7 = originalOwner;
  }
  originalOwner = tmp7;
  const isSettled2 = tmp6.isSettled;
  let avatarURL;
  if (owner != null) {
    avatarURL = owner.getAvatarURL(arg1, 32);
  }
  items = [isConjureMobileEnabled, avatarURL];
  const effect = remixProject.useEffect(() => {
    let tmp = closure_1;
    if (closure_1) {
      tmp = typeof avatarURL === "string";
    }
    if (tmp) {
      ImagePreload.preloadImage(avatarURL);
    }
  }, items);
  const items1 = [owner, tmp7, project, remixProject, editProject, conjureProjectId, isSettled, isSettled2];
  return remixProject.useMemo(
    () => ({
      creator: owner,
      originalCreator: originalOwner,
      project,
      remixProject,
      editProject,
      isSettled: null != closure_0 && isSettled && isSettled2,
    }),
    items1,
  );
}
