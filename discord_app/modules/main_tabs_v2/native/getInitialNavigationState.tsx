// discord_app/modules/main_tabs_v2/native/getInitialNavigationState.tsx
import LoggerDefault from "../../debug/Logger.tsx";
import router_utils from "../../routing/router_utils.tsx";
import matchPathCompat from "../../routing/matchPathCompat.tsx";
import RouteUtils from "../../routing/RouteUtils.tsx";
import useChatLayout from "../../chat/native/useChatLayout.tsx";
import getGuildTransitionRoute from "../../routing/getGuildTransitionRoute.tsx";
import SelectedChannelActionCreatorsDefault from "../../../actions/SelectedChannelActionCreators.tsx";
import HomeDrawerExperiment from "../../home_drawer/native/HomeDrawerExperiment.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import DefaultRouteStore from "../../../stores/DefaultRouteStore.tsx";
import SelectedChannelStore from "../../../stores/SelectedChannelStore.tsx";

require = fn;
function getInitialGuildState(guildId, channelId, flag) {
  flag = flag2;
  if (flag2 === undefined) {
    flag = false;
  }
  const chatLayout = useChatLayout.getChatLayout();
  const isChatLockedOpen = chatLayout.isChatLockedOpen;
  if (channelId == null) {
    channelId = SelectedChannelStore.getChannelId(guildId);
  }
  if (channelId == null) {
    let tmp7;
    if (guildId === metroImportDefault) {
      if (chatLayout.isChatBesideChannelList) {
        const first = _slicedToArray(getGuildTransitionRoute.getGuildTransitionRoute(tmp6), 1)[0];
        tmp7 = first;
        const tmp2Result = getGuildTransitionRoute;
      }
    }
    channelId = tmp7;
  }
  if (flag) {
    if (null != channelId) {
      if (!isChatLockedOpen) {
        if (!flag) {
          items = [true];
          const obj2 = { index: 0, routes: null };
          const obj3 = { name: "tabs", state: null };
          const obj4 = { routes: null, index: 0 };
          const obj5 = { name: "guilds", params: null };
          const obj6 = { guildId, channelId };
          obj5.params = obj6;
          const items1 = [obj5];
          obj4.routes = items1;
          obj3.state = obj4;
          const items2 = [obj3];
          const obj7 = { name: "channel", params: null };
          const obj8 = { guildId, channelId };
          obj7.params = obj8;
          items2[1] = obj7;
          const obj9 = { name: "main", state: null };
          const obj10 = { routes: items2, index: items2.length - 1 };
          obj9.state = obj10;
          const items3 = [obj9];
          obj2.routes = items3;
          items[1] = obj2;
        }
        return items;
      }
    }
  }
  const items4 = [isChatLockedOpen && null != channelId];
  const obj11 = { index: 0, routes: null };
  const obj12 = { name: "tabs", state: null };
  const obj13 = { routes: null, index: 0 };
  const items5 = [{ name: "guilds", params: { guildId, channelId, drawerOpen: flag } }];
  obj13.routes = items5;
  obj12.state = obj13;
  const items6 = [obj12];
  const obj15 = { name: "main", state: { routes: items6, index: items6.length - 1 } };
  const items7 = [obj15];
  obj11.routes = items7;
  items4[1] = obj11;
  items = items4;
  const obj14 = { name: "guilds", params: { guildId, channelId, drawerOpen: flag } };
  const obj16 = { routes: items6, index: items6.length - 1 };
  const tmp10 = isChatLockedOpen && null != channelId;
}
function computeInitialNavigationStateWithoutLogging() {
  if (null != AuthenticationStore.getToken()) {
    const _location = router_utils.getHistory().location;
    const obj4 = { path: null };
    const RouteParam = RouteUtils.RouteParam;
    const obj3 = matchPathCompat;
    const RouteParam2 = RouteUtils.RouteParam;
    obj4.path = React5.CHANNEL(RouteParam.guildId(), RouteParam2.channelId({ optional: true }), ":messageId?");
    const matchPathResult = obj3.matchPath(_location.pathname, obj4);
    const MobileHomeDrawerExperiment = HomeDrawerExperiment.MobileHomeDrawerExperiment;
    const tmp5 = MobileHomeDrawerExperiment.getConfig({ location: "app-start" }).landOnHome && null == matchPathResult;
    if (null == matchPathResult) {
      const obj6 = { path: null };
      const RouteParam3 = RouteUtils.RouteParam;
      const tmpResult = matchPathCompat;
      const RouteParam4 = RouteUtils.RouteParam;
      obj6.path = React5.CHANNEL(RouteParam3.guildId(), RouteParam4.channelId({ optional: true }), ":messageId?");
      let matchPathResult1 = tmpResult.matchPath(DefaultRouteStore.lastNonVoiceRoute, obj6);
      let flag = false;
      const guildIdResult1 = RouteParam3.guildId();
    } else {
      flag = _location.openChannel;
      if (flag == null) {
        flag = false;
      }
      matchPathResult1 = matchPathResult;
    }
    let params;
    if (matchPathResult1 != null) {
      params = matchPathResult1.params;
    }
    if (params == null) {
      params = {};
    }
    ({ channelId, guildId } = params);
    if (null == guildId) {
      items = [{ page: "private-channels" }];
      let flag2 = tmp5;
      if (tmp5 === undefined) {
        flag2 = false;
      }
      items[1] = getInitialGuildState(metroImportDefault, undefined, false, flag2)[1];
      return items;
    } else {
      if (!flag) {
        flag = guildId !== metroImportDefault;
      }
      const tmp16 = _slicedToArray(getInitialGuildState(guildId, channelId, flag, tmp5), 2);
      let str2 = "other";
      if (!tmp16[0]) {
        let str3 = "guild-channels";
        if (guildId === metroImportDefault) {
          str3 = "private-channels";
        }
        str2 = str3;
      }
      if ("private-channels" === str2) {
        const obj7 = { page: str2 };
        const items1 = [obj7, tmp17];
        let items2 = items1;
      } else {
        const obj8 = { page: str2, guildId };
        items2 = [obj8, tmp17];
      }
      return items2;
    }
    const guildIdResult = RouteParam.guildId();
  } else {
    const items3 = [{ page: "other" }];
    const obj = { routes: null, index: 0 };
    const items4 = [{ name: "auth" }];
    obj.routes = items4;
    items3[1] = obj;
    return items3;
  }
}
const Constants = fn(1071);
({ ME: metroImportDefault, Routes: closure_8 } = Constants);
const logger = new LoggerDefault("getInitialNavigationState");
const size = fn(2);
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/getInitialNavigationState.tsx");

export default function getInitialNavigationState(arr) {
  const tmp = computeInitialNavigationStateWithoutLogging()[1];
  let routes = tmp;
  if (null != arr) {
    const item = arr.forEach((item) => {
      routes = routes.routes;
      return routes.push(item);
    });
  }
  return tmp;
}
export function wrapRouteForRootNavigator(items) {
  const obj = { name: "main", state: { routes: items, index: items.length - 1 } };
  items = [obj];
  return items;
}
export function getInitialAuthState() {
  const obj = { routes: null, index: 0 };
  items = [{ name: "auth" }];
  obj.routes = items;
  return obj;
}
export { getInitialGuildState };
export function selectInitialPrivateChannel(arg0, channelId) {
  let isChatBesideChannelList = arg0 === metroImportDefault;
  if (isChatBesideChannelList) {
    isChatBesideChannelList = null != channelId;
  }
  if (isChatBesideChannelList) {
    isChatBesideChannelList = useChatLayout.getChatLayout().isChatBesideChannelList;
  }
  if (isChatBesideChannelList) {
    isChatBesideChannelList = SelectedChannelStore.getChannelId(metroImportDefault) !== channelId;
  }
  if (isChatBesideChannelList) {
    const obj3 = { guildId: metroImportDefault, channelId, opensChannel: false };
    const channel = SelectedChannelActionCreatorsDefault.selectChannel(obj3);
  }
}
export function computeInitialNavigationState() {
  const tmp = computeInitialNavigationStateWithoutLogging();
  logger.log("Initial State:", tmp);
  return tmp;
}
