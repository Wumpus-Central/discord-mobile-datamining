// === Module 12326: openConjureProject ===

// Module 12326 (openConjureProject)
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1099 */;
import ChannelConstants from "ChannelConstants" /* 5060 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const result = size.fileFinishedImporting("modules/conjure/projects/openConjureProject.tsx");

export function openConjureProject(guildId, id, arg2) {
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  const navigationReplace = obj.navigationReplace;
  const CONJURE_PROJECT = StaticChannelRoute.CONJURE_PROJECT;
  if (null == id) {
    let CHANNELResult = Routes.CHANNEL(guildId, CONJURE_PROJECT);
  } else {
    CHANNELResult = Routes.CHANNEL(guildId, CONJURE_PROJECT, id);
  }
  if (null == navigationReplace) {
    router_utils.transitionTo(CHANNELResult);
  } else {
    const obj3 = { navigationReplace };
    router_utils.transitionTo(CHANNELResult, obj3);
  }
}