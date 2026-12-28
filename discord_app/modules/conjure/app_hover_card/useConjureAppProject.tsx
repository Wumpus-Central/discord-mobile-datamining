// discord_app/modules/conjure/app_hover_card/useConjureAppProject.tsx
import ConjureActionCreators from "../projects/ConjureActionCreators.tsx";
import useEditableConjureProject from "../projects/useEditableConjureProject.tsx";
import useConjureOpensExternalAppDefault from "../publish/useConjureOpensExternalApp.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildMemberStore from "../../../stores/GuildMemberStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

require = fn;
const canRemixProject = fn(5552).canRemixProject;
const ConjureAppHoverCard = "ConjureAppHoverCard";
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/app_hover_card/useConjureAppProject.tsx");

export default function useConjureAppProject(arg0, guildId, arg2) {
  _require = arg0;
  importDefault = arg2;
  const tmp4 =
    require("ConjureGuildExperiment").useIsConjureGuildEnabled({ guildId, location: ConjureAppHoverCard }) &&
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
  const obj2 = { guildId, location: ConjureAppHoverCard };
  const items1 = [
    ConjureProjectStore,
    isUnavailable,
    canEdit,
    closure_6,
    UserStore,
    require("ApexExperiment").ApexExperimentStore,
  ];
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
      const obj = {
        project: tmp2,
        canEdit: useEditableConjureProject.canEditConjureProject(tmp2, ConjureAppHoverCard, {
          autoTrackExposure: false,
        }),
        isUnavailable: null,
      };
      let result = null != closure_0;
      if (result) {
        result = ConjureActionCreators.isConjureProjectUnavailable(closure_0);
        const tmp5Result = ConjureActionCreators;
      }
      obj.isUnavailable = result;
      return obj;
    },
    items2,
  );
  project = stateFromStoresObject.project;
  canEdit = stateFromStoresObject.canEdit;
  isUnavailable = stateFromStoresObject.isUnavailable;
  const tmp7 = useConjureOpensExternalAppDefault(arg0);
  closure_6 = tmp7;
  const items3 = [project, tmp4, tmp7, canEdit, arg0, isUnavailable];
  return project.useMemo(() => {
    const obj = { project, remixProject: null, editProject: null, isSettled: null };
    let tmp2 = null;
    if (closure_2) {
      tmp2 = null;
      if (!closure_6) {
        tmp2 = null;
        if (null != project) {
          tmp2 = null;
          if (canRemixProject(project)) {
            tmp2 = project;
          }
        }
      }
    }
    obj.remixProject = tmp2;
    let tmp5 = null;
    if (canEdit) {
      tmp5 = project;
    }
    obj.editProject = tmp5;
    obj.isSettled = null == closure_0 || null != project || isUnavailable;
    return obj;
  }, items3);
}
