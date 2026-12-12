// discord_app/modules/conjure/app_hover_card/useConjureAppProject.tsx
import ConjureActionCreators from "../projects/ConjureActionCreators.tsx";
import useConjureOpensExternalAppDefault from "../publish/useConjureOpensExternalApp.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureProjectStore_mod from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

require = fn;
let ConjureProjectStore = fn(5423);
({ canRemixProject: closure_4, isProjectOwner: hasOwnProperty } = ConjureProjectStore);
let ConjureProjectStore = ConjureProjectStore_mod;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/app_hover_card/useConjureAppProject.tsx");

export default function useConjureAppProject(arg0, guildId, arg2) {
  _require = arg0;
  importDefault = arg2;
  const tmp4 =
    require("ConjureGuildExperiment").useIsConjureGuildEnabled({ guildId, location: "ConjureAppHoverCard" }) &&
    null != guildId;
  dependencyMap = tmp4;
  items = [arg2, arg0];
  const effect = project.useEffect(() => {
    let tmp = closure_1;
    if (closure_1) {
      tmp = null != closure_0;
    }
    if (tmp) {
      items = [closure_0];
      const missingConjureProjects = ConjureActionCreators.loadMissingConjureProjects(items);
    }
  }, items);
  let obj = require("ConjureGuildExperiment");
  const items1 = [ConjureProjectStore];
  const items2 = [arg0];
  const stateFromStoresObject = require("initialize").useStateFromStoresObject(
    items1,
    () => {
      let tmp2 = null;
      if (null != closure_0) {
        project = ConjureProjectStore.getProject(closure_0);
        if (project == null) {
          project = null;
        }
        tmp2 = project;
      }
      const obj = { project: tmp2, isUnavailable: null };
      let result = null != closure_0;
      if (result) {
        result = ConjureActionCreators.isConjureProjectUnavailable(closure_0);
      }
      obj.isUnavailable = result;
      return obj;
    },
    items2,
  );
  project = stateFromStoresObject.project;
  const isUnavailable = stateFromStoresObject.isUnavailable;
  const tmp7 = useConjureOpensExternalAppDefault(arg0);
  closure_5 = tmp7;
  const items3 = [project, tmp4, tmp7, arg0, isUnavailable];
  return project.useMemo(() => {
    const obj = { project, remixProject: null, editProject: null, isSettled: null };
    let tmp2 = null;
    if (closure_2) {
      tmp2 = null;
      if (!closure_5) {
        tmp2 = null;
        if (null != project) {
          tmp2 = null;
          if (React4(project)) {
            tmp2 = project;
          }
        }
      }
    }
    obj.remixProject = tmp2;
    let tmp5 = null;
    if (null != project) {
      tmp5 = null;
      if (hasOwnProperty(project)) {
        tmp5 = project;
      }
    }
    obj.editProject = tmp5;
    obj.isSettled = null == closure_0 || null != project || isUnavailable;
    return obj;
  }, items3);
}
