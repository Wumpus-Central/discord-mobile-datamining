// discord_app/modules/global_discovery/games/GlobalDiscoveryGamesStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import BackoffDefault from "../../../../discord_common/js/packages/backoff/Backoff.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import GlobalDiscoveryGamesConstants from "GlobalDiscoveryGamesConstants.tsx";
import size from "../../../../_runtime/metro/00002__.js";

({
  GLOBAL_DISCOVERY_GAMES_LATEST_ANNOUNCEMENT_BACKOFF_MAX_MS: c2,
  GLOBAL_DISCOVERY_GAMES_LATEST_ANNOUNCEMENT_BACKOFF_MIN_MS: c3,
} = GlobalDiscoveryGamesConstants);
let c4 = null;
let map = new Map();
let closure_6 = 0;
const Store = initializeDefault.Store;
class GlobalDiscoveryGamesStore extends Store {}
const prototype = GlobalDiscoveryGamesStore.prototype;
prototype["getTrendingGames"] = function getTrendingGames() {
  return c4;
};
prototype["getSessionGeneration"] = function getSessionGeneration() {
  return closure_6;
};
prototype["getAnnouncement"] = function getAnnouncement(arg0) {
  value = map.get(arg0);
  let announcement;
  if (value != null) {
    const latest = value.latest;
    if (latest != null) {
      announcement = latest.announcement;
    }
  }
  return announcement;
};
prototype["isAnnouncementFresh"] = function isAnnouncementFresh(arg0, arg1) {
  value = map.get(arg0);
  let latest;
  if (value != null) {
    latest = value.latest;
  }
  let tmp3 = null != latest;
  if (tmp3) {
    const _Date = Date;
    tmp3 = Date.now() - latest.fetchedAt < arg1;
  }
  return tmp3;
};
prototype["isAnnouncementRetryDelayed"] = function isAnnouncementRetryDelayed(arg0) {
  value = map.get(arg0);
  let retry;
  if (value != null) {
    retry = value.retry;
  }
  let tmp3 = null != retry;
  if (tmp3) {
    const _Date = Date;
    tmp3 = Date.now() < retry.retryAt;
  }
  return tmp3;
};
GlobalDiscoveryGamesStore.displayName = "GlobalDiscoveryGamesStore";
const globalDiscoveryGamesStore = new GlobalDiscoveryGamesStore(DispatcherDefault, {
  GLOBAL_DISCOVERY_GAMES_TRENDING_FETCH_SUCCESS: function handleTrendingFetchSuccess(data) {
    data = data.data;
    const obj = { week: data.week, games: null };
    const games = data.games;
    obj.games = games.map((item) => Object.assign(item, Object.assign({ game: 0 })));
    c4 = obj;
  },
  GLOBAL_DISCOVERY_GAMES_ANNOUNCEMENTS_FETCH_SUCCESS: function handleAnnouncementsFetchSuccess(arg0) {
    for (const item10010 of tmp2) {
      let obj = { latest: null, retry: null };
      let obj2 = { announcement: item10010, fetchedAt: tmp };
      obj.latest = obj2;
      let result = map.set(item10010.gameId, obj);
      continue;
    }
  },
  GLOBAL_DISCOVERY_GAMES_ANNOUNCEMENTS_FETCH_FAILURE: function handleAnnouncementsFetchFailure(arg0) {
    const timestamp = Date.now();
    const iter = arg0.gameIds[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      let obj = map.get(nextResult);
      if (obj == null) {
        obj = { latest: null, retry: null };
      }
      let retry = obj.retry;
      let backoff;
      let tmp5 = obj;
      if (retry != null) {
        backoff = retry.backoff;
      }
      if (backoff == null) {
        let tmp11 = new.target;
        let tmp12 = new.target;
        backoff = new BackoffDefault(React3, React2);
      }
      let obj2 = {};
      let merged = Object.assign(tmp5);
      let obj3 = { backoff, retryAt: timestamp + backoff.fail() };
      obj2.retry = obj3;
      let result = map.set(tmp3, obj2);
      continue;
    }
    return false;
  },
  LOGOUT: function handleLogout() {
    c4 = null;
    map = new Map();
    closure_6 = closure_6 + 1;
  },
});
let result = size.fileFinishedImporting("modules/global_discovery/games/GlobalDiscoveryGamesStore.tsx");

export default globalDiscoveryGamesStore;
