// discord_app/modules/tabs/ChannelTabRoutes.tsx
import RouteConstants from "../routing/RouteConstants.tsx";
import _mod1101 from "../../../_runtime/metro/01101__.js";
import util from "../../intl/index.native.tsx";
import _modDef2935 from "../parent_tools/FamilyCenter.messages.js";
import _modDef2967 from "../premium/powerups/GuildPowerups.messages.js";
import _modDef3555 from "../game_server/GameServer.messages.js";
import _modDef4499 from "../conjure/intl/ConjureUntranslated.messages.js";
import PseudoGuildLookup from "../pseudo_guilds/PseudoGuildLookup.tsx";
import matchPathCompat from "../routing/matchPathCompat.tsx";
import RouteUtils from "../routing/RouteUtils.tsx";
import Constants from "../../Constants.tsx";
import ChannelConstants from "../channel/ChannelConstants.tsx";
import size from "../../../_runtime/metro/00002__.js";

function getRouteTabForLocation(location) {
  ({ pathname, search } = location);
  if (search === undefined) {
    search = "";
  }
  let str = location.hash;
  if (str === undefined) {
    str = "";
  }
  if (pathname !== Routes.APP) {
    const _HermesInternal2 = HermesInternal;
    if (!pathname.startsWith("" + tmp.APP + "/")) {
      const _HermesInternal = HermesInternal;
      const combined = "" + pathname + search + str;
      const pathname2 = _mod1101.parsePath(combined).pathname;
      let str2 = "";
      if (undefined !== pathname2) {
        str2 = pathname2;
      }
      const obj2 = { path: path3 };
      const matchPathResult = matchPathCompat.matchPath(str2, obj2);
      if (null != matchPathResult) {
        if (isStaticChannelRoute(matchPathResult.params.page)) {
          obj3 = { page: matchPathResult.params.page, guildId: matchPathResult.params.guildId };
          let obj8 = obj3;
        }
        const page = obj8.page;
        if ("other" === page) {
          const obj4 = { path: path2 };
          if (null != tmp3Result4.matchPath(pathname, obj4)) {
            const obj5 = { path: path2, exact: true };
            const matchPathResult1 = matchPathCompat.matchPath(pathname, obj5);
            let pseudoGuild;
            if (null != matchPathResult1) {
              pseudoGuild = PseudoGuildLookup.getPseudoGuild(matchPathResult1.params.guildId);
              const tmp3Result6 = PseudoGuildLookup;
            }
            let tmp16 = null;
            if (null != pseudoGuild) {
              tmp16 = null;
              if (!pseudoGuild.navigation.remembersSelection) {
                const obj6 = { kind: "route", routePath: combined, routeLabel: null };
                const identity = pseudoGuild.identity;
                obj6.routeLabel = identity.getDisplayName();
                tmp16 = obj6;
              }
            }
            return tmp16;
          }
          tmp3Result4 = matchPathCompat;
        }
        const obj7 = { kind: "route", routePath: combined, routeLabel: null };
        let stringResult;
        if (obj3[page] != null) {
          stringResult = tmp12();
        }
        if (stringResult == null) {
          const intl = util.intl;
          stringResult = intl.string(util.t["/7xJCF"]);
        }
        obj7.routeLabel = stringResult;
        return obj7;
      }
      const found = items.find((path) => {
        path = path.path;
        if (true === path.exact) {
          let startsWithResult = str === path;
        } else {
          startsWithResult = str === path;
          if (!startsWithResult) {
            const _HermesInternal = HermesInternal;
            startsWithResult = obj.startsWith("" + path + "/");
          }
          obj = str;
        }
        return startsWithResult;
      });
      let str3;
      if (found != null) {
        str3 = found.page;
      }
      if (str3 == null) {
        str3 = "other";
      }
      obj8 = { page: str3, guildId: null };
      const tmp3Result = matchPathCompat;
    }
  }
  return null;
}
({ ME: c3, Routes } = Constants);
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const isStaticChannelRoute = ChannelConstants.isStaticChannelRoute;
const RouteParam = RouteUtils.RouteParam;
const RouteParam2 = RouteUtils.RouteParam;
let path = Routes.CHANNEL(RouteParam.guildId(), RouteParam2.channelId(), ":messageId?");
const RouteParam3 = RouteUtils.RouteParam;
const path2 = Routes.CHANNEL(RouteParam3.guildId());
const RouteParam4 = RouteUtils.RouteParam;
const path3 = Routes.CHANNEL(RouteParam4.guildId(), ":page");
const items = [
  { page: "friends", path: Routes.FRIENDS, exact: true },
  { page: "collectibles_shop", path: Routes.COLLECTIBLES_SHOP },
  { page: "quests", path: Routes.QUEST_HOME },
  { page: "nitro", path: Routes.APPLICATION_STORE },
  { page: "discover", path: Routes.GLOBAL_DISCOVERY },
  { page: "discover", path: Routes.GUILD_DISCOVERY },
  { page: "message_requests", path: Routes.MESSAGE_REQUESTS },
  { page: "icymi", path: Routes.ICYMI },
  { page: "library", path: Routes.APPLICATION_LIBRARY },
  { page: "family_center", path: Routes.FAMILY_CENTER },
  { page: "my_projects", path: Routes.CONJURE },
];
const guildIdResult = RouteParam.guildId();
let obj = { page: "friends", path: Routes.FRIENDS, exact: true };
items[11] = { page: "notifications", path: Routes.CHANNEL(RouteConstants.NOTIFICATIONS_INBOX), exact: true };
let obj3 = {
  friends() {
    const intl = util.intl;
    return intl.string(util.t.TdEu5X);
  },
  collectibles_shop() {
    const intl = util.intl;
    return intl.string(util.t.pWG4ze);
  },
  quests() {
    const intl = util.intl;
    return intl.string(util.t.JALI2K);
  },
  nitro() {
    const intl = util.intl;
    return intl.string(util.t.Ipxkog);
  },
  discover() {
    const intl = util.intl;
    return intl.string(util.t["4nEZLk"]);
  },
  message_requests() {
    const intl = util.intl;
    return intl.string(util.t.e7GWjQ);
  },
  icymi() {
    const intl = util.intl;
    return intl.string(util.t["jnXV/V"]);
  },
  library() {
    const intl = util.intl;
    return intl.string(util.t.cw57ar);
  },
  family_center() {
    const intl = util.intl;
    return intl.string(_modDef2935.RZqaJn);
  },
  my_projects() {
    const intl = util.intl;
    return intl.string(_modDef4499.uk6jhJ);
  },
  notifications() {
    const intl = util.intl;
    return intl.string(util.t.HcoRu0);
  },
};
obj3[StaticChannelRoute.CONJURE] = () => {
  const intl = util.intl;
  return intl.string(_modDef4499.uk6jhJ);
};
obj3[StaticChannelRoute.CONJURE_PROJECT] = () => {
  const intl = util.intl;
  return intl.string(_modDef4499.uk6jhJ);
};
obj3[StaticChannelRoute.ROLE_SUBSCRIPTIONS] = () => {
  const intl = util.intl;
  return intl.string(util.t["KzCF/6"]);
};
obj3[StaticChannelRoute.GAME_SHOP] = () => {
  const intl = util.intl;
  return intl.string(util.t.vyaWs7);
};
obj3[StaticChannelRoute.GUILD_SHOP] = () => {
  const intl = util.intl;
  return intl.string(util.t.al5EXL);
};
obj3[StaticChannelRoute.MEMBER_APPLICATIONS] = () => {
  const intl = util.intl;
  return intl.string(util.t.oclz3Z);
};
obj3[StaticChannelRoute.MEMBER_SAFETY] = () => {
  const intl = util.intl;
  return intl.string(util.t.oclz3Z);
};
obj3[StaticChannelRoute.GUILD_HOME] = () => {
  const intl = util.intl;
  return intl.string(util.t.VbpLyU);
};
obj3[StaticChannelRoute.CHANNEL_BROWSER] = () => {
  const intl = util.intl;
  return intl.string(util.t.et6wav);
};
obj3[StaticChannelRoute.CUSTOMIZE_COMMUNITY] = () => {
  const intl = util.intl;
  return intl.string(util.t.h9mGOP);
};
obj3[StaticChannelRoute.GUILD_BOOSTS] = () => {
  const intl = util.intl;
  return intl.string(_modDef2967.yv3DJJ);
};
obj3[StaticChannelRoute.GAME_SERVERS] = () => {
  const intl = util.intl;
  return intl.string(_modDef3555.vCzwM7);
};
obj3[StaticChannelRoute.GUILD_OFFICIAL_MESSAGES] = () => {
  const intl = util.intl;
  return intl.string(util.t.xHEzFh);
};
obj3[StaticChannelRoute.GUILD_SPACE] = () => {
  const intl = util.intl;
  return intl.string(util.t["04IVMq"]);
};
const result = size.fileFinishedImporting("modules/tabs/ChannelTabRoutes.tsx");

export function getChannelTabPage(routePath) {
  const pathname = _mod1101.parsePath(routePath).pathname;
  let str = "";
  if (undefined !== pathname) {
    str = pathname;
  }
  const matchPathResult = matchPathCompat.matchPath(str, { path: path3 });
  if (null != matchPathResult) {
    if (isStaticChannelRoute(matchPathResult.params.page)) {
      obj3 = { page: matchPathResult.params.page, guildId: matchPathResult.params.guildId };
      return obj3;
    }
  }
  const found = items.find((path) => {
    path = path.path;
    if (true === path.exact) {
      let startsWithResult = str === path;
    } else {
      startsWithResult = str === path;
      if (!startsWithResult) {
        const _HermesInternal = HermesInternal;
        startsWithResult = obj.startsWith("" + path + "/");
      }
      obj = str;
    }
    return startsWithResult;
  });
  let page;
  if (found != null) {
    page = found.page;
  }
  if (page == null) {
    page = "other";
  }
  return { page, guildId: null };
}
export function getChannelTabPageName(routePath) {
  const pathname = _mod1101.parsePath(routePath).pathname;
  let str = "";
  if (undefined !== pathname) {
    str = pathname;
  }
  const matchPathResult = matchPathCompat.matchPath(str, { path: path3 });
  if (null != matchPathResult) {
    if (isStaticChannelRoute(matchPathResult.params.page)) {
      obj3 = { page: matchPathResult.params.page, guildId: matchPathResult.params.guildId };
    }
    const page = { page: str2, guildId: null }.page;
    if ("friends" !== page) {
      if ("quests" !== page) {
        if ("nitro" !== page) {
          if ("collectibles_shop" === page) {
            return "shop";
          } else if (StaticChannelRoute.CONJURE === page) {
            return "conjure";
          } else {
            return "other";
          }
        }
      }
    }
    return page;
  }
  const found = items.find((path) => {
    path = path.path;
    if (true === path.exact) {
      let startsWithResult = str === path;
    } else {
      startsWithResult = str === path;
      if (!startsWithResult) {
        const _HermesInternal = HermesInternal;
        startsWithResult = obj.startsWith("" + path + "/");
      }
      obj = str;
    }
    return startsWithResult;
  });
  str2 = undefined;
  if (found != null) {
    str2 = found.page;
  }
  if (str2 == null) {
    str2 = "other";
  }
  const obj2 = { path: path3 };
  const tmpResult = matchPathCompat;
}
export function getFriendsTabLocation() {
  const obj = { kind: "route", routePath: Routes.FRIENDS, routeLabel: null };
  const intl = util.intl;
  obj.routeLabel = intl.string(util.t.TdEu5X);
  return obj;
}
export { getRouteTabForLocation };
export function getTabLocationForPath(path) {
  const parsePathResult = _mod1101.parsePath(path);
  const pathname = parsePathResult.pathname;
  const tmp4 = getRouteTabForLocation({ pathname, search: parsePathResult.search, hash: parsePathResult.hash });
  if (null != tmp4) {
    return tmp4;
  } else {
    obj3 = { path, exact: true };
    const matchPathResult = matchPathCompat.matchPath(pathname, obj3);
    if (null != matchPathResult) {
      if (!isStaticChannelRoute(matchPathResult.params.channelId)) {
        const params = matchPathResult.params;
        const guildId = params.guildId;
        const obj4 = { kind: "channel", channelId: params.channelId, guildId: null };
        let tmp9 = null;
        if (guildId !== React3) {
          tmp9 = guildId;
        }
        obj4.guildId = tmp9;
        return obj4;
      }
    }
    return null;
  }
  const obj2 = { pathname, search: parsePathResult.search, hash: parsePathResult.hash };
}
export function isSameTabLocation(atResult, routeTabForLocation2) {
  if ("route" === atResult.kind) {
    let tmp = "route" === routeTabForLocation2.kind && atResult.routePath === routeTabForLocation2.routePath;
    const tmp2 = "route" === routeTabForLocation2.kind && atResult.routePath === routeTabForLocation2.routePath;
  } else {
    tmp = "channel" === routeTabForLocation2.kind && atResult.channelId === routeTabForLocation2.channelId;
  }
  return tmp;
}
