// discord_app/modules/favorites/FavoriteManager.tsx
import FavoritesUtils from "FavoritesUtils.tsx";
import FavoritesActionCreators from "FavoritesActionCreators.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import AuthenticationStore from "../../stores/AuthenticationStore.tsx";
import FavoriteStore from "FavoriteStore.tsx";
import AutomaticLifecycleManager from "../../lib/AutomaticLifecycleManager.tsx";

require = fn;
function handleChannelDelete(channel) {
  const result = FavoritesActionCreators.removeFavoriteChannel(channel.channel.id, { trackAnalytics: false });
}
function handleCategoryCollapse(id) {
  const result = FavoritesActionCreators.setFavoriteCategoriesCollapsed(true, id.id);
}
function handleCategoryExpand(id) {
  const result = FavoritesActionCreators.setFavoriteCategoriesCollapsed(false, id.id);
}
function handleCategoryCollapseAll(guildId) {
  if (obj.isFavoritesGuildId(guildId.guildId)) {
    const result = FavoritesActionCreators.setFavoriteCategoriesCollapsed(true);
    const tmpResult = FavoritesActionCreators;
  }
  obj = FavoritesUtils;
}
function handleCategoryExpandAll(guildId) {
  if (obj.isFavoritesGuildId(guildId.guildId)) {
    const result = FavoritesActionCreators.setFavoriteCategoriesCollapsed(false);
    const tmpResult = FavoritesActionCreators;
  }
  obj = FavoritesUtils;
}
function handleLogout() {
  timestampProducer(hasOwnProperty);
}
function handleThreadMembersUpdate(arg0) {
  ({ id, addedMembers, removedMemberIds } = arg0);
  const id1 = AuthenticationStore.getId();
  if (null != id1) {
    let hasItem;
    if (removedMemberIds != null) {
      hasItem = removedMemberIds.includes(id1);
    }
    if (true !== hasItem) {
      let someResult;
      if (addedMembers != null) {
        someResult = addedMembers.some((userId) => userId.userId === id1);
      }
      if (true === someResult) {
        const result = FavoritesActionCreators.autoAddJoinedThreadToFavorites(id);
        result.catch(NOOP);
      }
    } else {
      const result1 = FavoritesActionCreators.removeFavoriteChannel(id, { trackAnalytics: false });
    }
  }
}
function handleThreadCreate(channel) {
  channel = channel.channel;
  let member;
  if (channel != null) {
    member = channel.member;
  }
  let tmp2 = null != member;
  if (tmp2) {
    const joinTimestamp = channel.member.joinTimestamp;
    let tmp3 = null != joinTimestamp;
    if (tmp3) {
      const _Date = Date;
      const _Date2 = Date;
      const timestamp = Date.now();
      const date = new Date(joinTimestamp);
      tmp3 = timestamp - date.getTime() < 60000;
    }
    tmp2 = tmp3;
  }
  if (tmp2) {
    const result = FavoritesActionCreators.autoAddJoinedThreadToFavorites(channel.id);
    result.catch(NOOP);
  }
}
function handleThreadMemberUpdate(joinTimestamp) {
  joinTimestamp = joinTimestamp.joinTimestamp;
  ({ id, userId } = joinTimestamp);
  let tmp = AuthenticationStore.getId() === userId;
  if (tmp) {
    let tmp3 = null != joinTimestamp;
    if (tmp3) {
      const _Date = Date;
      const _Date2 = Date;
      const timestamp = Date.now();
      const date = new Date(joinTimestamp);
      tmp3 = timestamp - date.getTime() < 60000;
    }
    tmp = tmp3;
  }
  if (tmp) {
    const result = FavoritesActionCreators.autoAddJoinedThreadToFavorites(id);
    result.catch(NOOP);
  }
}
function handleThreadUpdate() {
  const self = this;
  const apply = closure_18.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_18 = async function _handleThreadUpdate(arg0) {
  let channel = arg0;
  c4 = 0;
  c5 = 0;
  c3 = 0;
  let iter = (async (arg0) => {
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_2 = tmp3;
            closure_1 = tmp17;
            let channel2;
            channel2 = channel.channel;
            c4 = 1;
            c5 = 1;
            return { value: "format", done: null };
          }
        } else {
          if (1 === tmp7) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else if (channel2.isArchivedThread()) {
              if (closure_130_4.isFavorite(channel2.id)) {
                c3 = 1;
                c4 = 3;
                c5 = 1;
                const obj6 = { value: closure_130_0(closure_130_1[5]).pruneInactiveFavoriteThreads(), done: false };
                return obj6;
              }
            }
          } else {
            if (2 === tmp7) {
              c3 = 0;
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 !== 2) {
              c3 = 0;
            }
            c3 = 0;
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          }
          c5 = 3;
        }
      } catch (tmp16) {
        if (tmp4 === c3) {
          c5 = tmp2;
          throw tmp16;
        } else {
          c4 = tmp;
        }
        tmp17 = c3;
      }
    }
  })();
  iter.next();
  return iter;
};
const FavoritesGuildSuggestionsStore = fn(18453);
({ NO_SUGGESTIONS: hasOwnProperty, setFavoritesGuildSuggestions: closure_6 } = FavoritesGuildSuggestionsStore);
const NOOP = fn(1071).NOOP;
const prototype = function FavoriteManager() {
  const applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
  applyArgumentsResult.actions = {
    CHANNEL_DELETE: handleChannelDelete,
    CATEGORY_COLLAPSE: handleCategoryCollapse,
    CATEGORY_EXPAND: handleCategoryExpand,
    CATEGORY_COLLAPSE_ALL: handleCategoryCollapseAll,
    CATEGORY_EXPAND_ALL: handleCategoryExpandAll,
    LOGOUT: handleLogout,
    THREAD_CREATE: handleThreadCreate,
    THREAD_MEMBERS_UPDATE: handleThreadMembersUpdate,
    THREAD_MEMBER_UPDATE: handleThreadMemberUpdate,
    THREAD_UPDATE: handleThreadUpdate,
  };
  return applyArgumentsResult;
}.prototype;
class prototype extends tmp3 {}
const prototype1 = new prototype();
const size = fn(2);
let result = size.fileFinishedImporting("modules/favorites/FavoriteManager.tsx");

export default prototype1;
