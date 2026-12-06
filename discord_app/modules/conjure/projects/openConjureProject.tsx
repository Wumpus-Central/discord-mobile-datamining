// discord_app/modules/conjure/projects/openConjureProject.tsx
import Constants from "../../../Constants.tsx";
import router_utils from "../../routing/router_utils.tsx";
import ChannelConstants from "../../channel/ChannelConstants.tsx";
import size from "../../../../_runtime/metro/00002__.js";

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
