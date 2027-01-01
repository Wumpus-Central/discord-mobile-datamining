// discord_app/modules/conjure/projects/conjureQuickSwitcherResults.tsx
import ConjureProjectStore2 from "ConjureProjectStore.tsx";
import conjureServerProject from "../server_workspace/conjureServerProject.tsx";
import ConjureGuildExperiment from "../experiments/ConjureGuildExperiment.tsx";
import InAppNavigationRecord2 from "../../autocompleter/record/InAppNavigationRecord.tsx";
import autocompleter_AutocompleterConstants from "../../autocompleter/AutocompleterConstants.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const ConjureProjectStore = ConjureProjectStore2;

const InAppNavigationRecord = InAppNavigationRecord2.InAppNavigationRecord;
const canPublishProject = ConjureProjectStore2.canPublishProject;
autocompleter_AutocompleterConstants.AutocompleterResultTypes;
let result = size.fileFinishedImporting("modules/conjure/projects/conjureQuickSwitcherResults.tsx");

export function isAccessibleConjureQuickSwitcherProject(id) {
  if (null != id) {
    if (!ConjureProjectStore.isProjectDeleting(id.id)) {
      if (canPublishProject(id)) {
        const result = conjureServerProject.conjureServerProjectGuildId(id);
        let tmp5 = null == result;
        if (!tmp5) {
          let result1 = null != GuildStore.getGuild(result);
          if (result1) {
            result1 = ConjureGuildExperiment.isConjureGuildEnabledWithoutExposure(result, "QuickSwitcher");
            const tmp2Result = ConjureGuildExperiment;
          }
          tmp5 = result1;
        }
        return tmp5;
      }
    }
  }
  return false;
}
export function getSearchableConjureProjects() {
  return [];
}
export function createConjureProjectNavigationResult(id) {
  let num = arg1;
  if (arg1 === undefined) {
    num = 0;
  }
  const obj = {
    type: AutocompleterResultTypes.IN_APP_NAVIGATION,
    record: InAppNavigationRecord.fromConjureProject(id.id, conjureServerProject.conjureProjectRoute(id.id), id.name),
    score: num,
    comparator: null,
    sortable: name.toLocaleLowerCase(),
  };
  ({ name: obj.comparator, name } = id);
  return obj;
}
export function createAutocompleterResultForConjureProjectId(id) {
  return null;
}
