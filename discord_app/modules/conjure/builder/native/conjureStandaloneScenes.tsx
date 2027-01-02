// discord_app/modules/conjure/builder/native/conjureStandaloneScenes.tsx
import Constants from "../../../../Constants.tsx";
import ChannelConstants from "../../../channel/ChannelConstants.tsx";
import NavigationRouteUtils from "../../../main_tabs_v2/helpers/NavigationRouteUtils.native.tsx";
import RootNavigationRef from "../../../main_tabs_v2/RootNavigationRef.native.tsx";
import openConjureHomeScreenDefault from "../../home/native/openConjureHomeScreen.tsx";
import openConjureProject from "../../projects/openConjureProject.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const Routes = Constants.Routes;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const map = new Map();
let result = size.fileFinishedImporting("modules/conjure/builder/native/conjureStandaloneScenes.tsx");

export const ConjureScreenScenes = {
  PROJECTS: "PROJECTS",
  CHAT: "CHAT",
  DEBUG: "DEBUG",
  ADD_TO_SERVER: "ADD_TO_SERVER",
};
export function pushServerProjectScreen(c0, id, project_list, arg3) {
  let obj = arg3;
  if (arg3 === undefined) {
    obj = {};
  }
  const CHANNELResult = Routes.CHANNEL(c0, StaticChannelRoute.CONJURE_PROJECT, id);
  if (null != project_list) {
    const result = map.set(CHANNELResult, project_list);
  } else {
    map.delete(CHANNELResult);
  }
  let tmp6 = true === obj.replace;
  if (!tmp6) {
    let tmp7 = "project_list" === project_list;
    if (tmp7) {
      const obj2 = NavigationRouteUtils;
      const rootNavigationRef = RootNavigationRef.getRootNavigationRef();
      let currentRoute;
      if (rootNavigationRef != null) {
        currentRoute = rootNavigationRef.getCurrentRoute();
      }
      const coerceChannelRouteResult = obj2.coerceChannelRoute(currentRoute);
      let prop;
      if (coerceChannelRouteResult != null) {
        prop = coerceChannelRouteResult.params.conjureListFromChannels;
      }
      tmp7 = prop;
    }
    tmp6 = tmp7;
  }
  let obj4;
  if (!tmp6) {
    obj4 = { navigationReplace: false };
  }
  openConjureProject.openConjureProject(c0, id, obj4);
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
