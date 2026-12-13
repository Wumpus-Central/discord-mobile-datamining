// discord_app/modules/conjure/pages/conjurePageRoutes.tsx
import Constants from "../../../Constants.tsx";
import ChannelConstants from "../../channel/ChannelConstants.tsx";
import matchPathCompat from "../../routing/matchPathCompat.tsx";
import RouteUtils from "../../routing/RouteUtils.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const Routes = Constants.Routes;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const items = [Routes.CONJURE, Routes.CONJURE_PROJECT(":projectId")];
const CONJURE_APPResult = Routes.CONJURE_APP(":projectId");
const hasOwnProperty = CONJURE_APPResult;
const RouteParam = RouteUtils.RouteParam;
const CHANNELResult = Routes.CHANNEL(RouteParam.guildId(), StaticChannelRoute.CONJURE_PROJECT, ":projectId");
const result = size.fileFinishedImporting("modules/conjure/pages/conjurePageRoutes.tsx");

export const CONJURE_PAGE_PATHS = items;
export const CONJURE_APP_PATH = CONJURE_APPResult;
export function conjurePageRoute(arg0) {
  if (null == arg0) {
    let CONJURE = Routes.CONJURE;
  } else {
    CONJURE = Routes.CONJURE_PROJECT(arg0);
  }
  return CONJURE;
}
export function conjureAppRoute(arg0) {
  return Routes.CONJURE_APP(arg0);
}
export function isConjurePagePath(pathname) {
  return null != matchPathCompat.matchPath(pathname, { path: items, exact: true });
}
export function isConjureAppPath(pathname) {
  return null != matchPathCompat.matchPath(pathname, { path: CONJURE_APPResult, exact: true });
}
export const CONJURE_SERVER_PROJECT_PATH = CHANNELResult;
export function conjureServerProjectRoute(result, arg1) {
  return Routes.CHANNEL(result, StaticChannelRoute.CONJURE_PROJECT, arg1);
}
export function conjureServerHomeRoute(arg0) {
  return Routes.CHANNEL(arg0, StaticChannelRoute.CONJURE);
}
export function conjurePageProjectId(pathname) {
  const obj = matchPathCompat;
  const matchPathResult = obj.matchPath(pathname, { path: Routes.CONJURE_PROJECT(":projectId"), exact: true });
  let projectId;
  if (matchPathResult != null) {
    projectId = matchPathResult.params.projectId;
  }
  if (projectId == null) {
    projectId = null;
  }
  return projectId;
}
export function conjureAppProjectId(pathname) {
  const matchPathResult = matchPathCompat.matchPath(pathname, { path: CONJURE_APPResult, exact: true });
  let projectId;
  if (matchPathResult != null) {
    projectId = matchPathResult.params.projectId;
  }
  if (projectId == null) {
    projectId = null;
  }
  return projectId;
}
export function conjureOpenProjectId(pathname) {
  const matchPathResult = matchPathCompat.matchPath(pathname, { path: CONJURE_APPResult, exact: true });
  let projectId;
  if (matchPathResult != null) {
    projectId = matchPathResult.params.projectId;
  }
  if (projectId == null) {
    projectId = null;
  }
  if (projectId == null) {
    const obj3 = { path: Routes.CONJURE_PROJECT(":projectId"), exact: true };
    const matchPathResult1 = matchPathCompat.matchPath(pathname, obj3);
    let projectId1;
    if (matchPathResult1 != null) {
      projectId1 = matchPathResult1.params.projectId;
    }
    if (projectId1 == null) {
      projectId1 = null;
    }
    projectId = projectId1;
    const tmpResult = matchPathCompat;
  }
  if (projectId == null) {
    const obj4 = { path: CHANNELResult, exact: true };
    const matchPathResult2 = matchPathCompat.matchPath(pathname, obj4);
    let projectId2;
    if (matchPathResult2 != null) {
      projectId2 = matchPathResult2.params.projectId;
    }
    projectId = projectId2;
    const tmpResult2 = matchPathCompat;
  }
  if (projectId == null) {
    projectId = null;
  }
  return projectId;
}
