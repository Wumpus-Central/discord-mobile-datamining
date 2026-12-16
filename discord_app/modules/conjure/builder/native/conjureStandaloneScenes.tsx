// === Module 19192: conjureStandaloneScenes ===

// Module 19192 (conjureStandaloneScenes)
import Constants from "Constants" /* 1071 */;
import ChannelConstants from "ChannelConstants" /* 5168 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10941 */;
import openConjureProject from "openConjureProject" /* 12534 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const map = new Map();
let result = size.fileFinishedImporting("modules/conjure/builder/native/conjureStandaloneScenes.tsx");

export const ConjureScreenScenes = { PROJECTS: "PROJECTS", CHAT: "CHAT", DEBUG: "DEBUG" };
export function pushServerProjectScreen(c0, id, project_list) {
  const CHANNELResult = Routes.CHANNEL(c0, StaticChannelRoute.CONJURE_PROJECT, id);
  if (null != project_list) {
    const result = map.set(CHANNELResult, project_list);
  } else {
    map.delete(CHANNELResult);
  }
  openConjureProject.openConjureProject(c0, id, { navigationReplace: false });
}
export function takeServerProjectEntryPoint(guildId, projectId) {
  const CHANNELResult = Routes.CHANNEL(guildId, StaticChannelRoute.CONJURE_PROJECT, projectId);
  value = map.get(CHANNELResult);
  map.delete(CHANNELResult);
  return value;
}
export function projectOpener(c0, arg1) {
  closure_0 = c0;
  closure_1 = arg1;
  return (id, guildId) => {
    if (guildId === closure_0) {
      closure_1(id);
    } else if (null == guildId) {
      openConjureHomeScreenDefault(id);
    } else {
      openConjureProject.openConjureProject(guildId, id);
    }
  };
}