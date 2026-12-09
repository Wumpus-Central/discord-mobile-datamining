// === Module 18965: conjureStandaloneScenes ===

// Module 18965 (conjureStandaloneScenes)
import Constants from "Constants" /* 1071 */;
import ChannelConstants from "ChannelConstants" /* 5060 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10784 */;
import openConjureProject from "openConjureProject" /* 12326 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const map = new Map();
let result = size.fileFinishedImporting("modules/conjure/builder/native/conjureStandaloneScenes.tsx");

export const ConjureScreenScenes = { PROJECTS: "PROJECTS", CHAT: "CHAT", DEBUG: "DEBUG" };
export function pushServerProjectScreen(guildId, id, project_list) {
  const CHANNELResult = Routes.CHANNEL(guildId, StaticChannelRoute.CONJURE_PROJECT, id);
  if (null != project_list) {
    const result = map.set(CHANNELResult, project_list);
  } else {
    map.delete(CHANNELResult);
  }
  openConjureProject.openConjureProject(guildId, id, { navigationReplace: false });
}
export function takeServerProjectEntryPoint(guildId, projectId) {
  const CHANNELResult = Routes.CHANNEL(guildId, StaticChannelRoute.CONJURE_PROJECT, projectId);
  value = map.get(CHANNELResult);
  map.delete(CHANNELResult);
  return value;
}
export function projectOpener(arg0, arg1) {
  closure_0 = arg0;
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