// discord_app/modules/friend_suggestions/FriendSuggestionStore.tsx
import applyDefault from "../../../_runtime/00012_apply.js";
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import FriendSuggestionActionCreatorsDefault from "FriendSuggestionActionCreators.tsx";
import maybeDispatchDevOnlyDummyFriendSuggestionsDefault from "maybeDispatchDevOnlyDummyFriendSuggestions.tsx";
import UserRecord from "../../records/UserRecord.tsx";
import UserStore from "../../stores/UserStore.tsx";

const PlatformTypes = fn(1071).PlatformTypes;
let dependencyMap = {};
let c7 = false;
let c8 = false;
let c9 = false;
let c10 = false;
let c11 = null;
let closure_12 = [];
let obj = {};
let accountId = null;
let closure_15 = obj;
const Store = initializeDefault.Store;
class FriendSuggestionStore extends Store {}
const prototype = FriendSuggestionStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(UserStore);
};
prototype["getSteamSuggestions"] = function getSteamSuggestions() {
  return closure_12;
};
prototype["getSteamMatches"] = function getSteamMatches(arg0) {
  return arg0 === accountId ? closure_15 : obj;
};
prototype["hasLoaded"] = function hasLoaded() {
  return c9;
};
prototype["hasFetchError"] = function hasFetchError() {
  return c10;
};
prototype["isFetching"] = function isFetching() {
  return c7;
};
prototype["getSuggestionCount"] = function getSuggestionCount() {
  return length;
};
prototype["getSuggestions"] = function getSuggestions() {
  const entries = Object.entries(closure_5);
  return entries.map((item) => {
    [, tmp] = item;
    return tmp;
  });
};
prototype["getSuggestion"] = function getSuggestion(id) {
  return dependencyMap[id];
};
FriendSuggestionStore.displayName = "FriendSuggestionStore";
const friendSuggestionStore = new FriendSuggestionStore(DispatcherDefault, {
  CONNECTION_OPEN: function handleConnectionOpen(friendSuggestionCount) {
    c11 = null;
    closure_5 = {};
    closure_12 = [];
    accountId = null;
    closure_15 = obj;
    c7 = false;
    c8 = false;
    c10 = false;
    friendSuggestionCount = friendSuggestionCount.friendSuggestionCount;
    c9 = 0 === friendSuggestionCount;
    if (friendSuggestionCount > 0) {
      c8 = true;
      let flag2 = !c7;
      if (!c7) {
        flag2 = true;
      }
      if (flag2) {
        c7 = true;
        c8 = false;
        obj = FriendSuggestionActionCreatorsDefault;
        const response = obj.fetch();
      }
    } else {
      maybeDispatchDevOnlyDummyFriendSuggestionsDefault();
    }
  },
  LOGOUT: function handleLogout() {
    c11 = null;
    closure_5 = {};
    closure_12 = [];
    accountId = null;
    closure_15 = obj;
    c7 = false;
    c8 = false;
    c9 = false;
    c10 = false;
  },
  STEAM_FRIEND_MATCHES_SUCCESS: function handleSteamFriendMatchesSuccess(userId) {
    const currentUser = UserStore.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    if (id !== userId.userId) {
      return false;
    } else {
      accountId = userId.accountId;
      const _Object = Object;
      const matches = userId.matches;
      closure_15 = Object.fromEntries(
        matches.map((suggested_user_id) => {
          items = [suggested_user_id.suggested_user_id, suggested_user_id];
          return items;
        }),
      );
    }
  },
  LOAD_FRIEND_SUGGESTIONS: function handleLoadFriendSuggestions(requestId) {
    requestId = requestId.requestId;
    c7 = true;
    c10 = false;
  },
  FRIEND_SUGGESTION_CREATE: function handleFriendSuggestionCreate(suggestion) {
    suggestion = suggestion.suggestion;
    if (null != suggestion.contact_names) {
      if (suggestion.contact_names.length >= 2) {
        const contact_names = suggestion.contact_names;
        const substr = contact_names.slice(0, 2);
      }
      obj = {
        key: suggestion.suggested_user.id,
        name: null,
        user: null,
        mutualFriendsCount: null,
        contactNames: null,
        reasons: null,
      };
      const firstResult = applyDefault.first(suggestion.reasons);
      let name;
      if (firstResult != null) {
        name = firstResult.name;
      }
      obj.name = name;
      const tmp9 = new UserRecord(suggestion.suggested_user);
      obj.user = tmp9;
      obj.mutualFriendsCount = suggestion.mutual_friends_count;
      obj.contactNames = [];
      obj.reasons = suggestion.reasons;
      const obj3 = {};
      const merged = Object.assign(dependencyMap);
      obj3[obj.key] = obj;
      dependencyMap = obj3;
      const _Object = Object;
      const values = Object.values(dependencyMap);
      closure_12 = values.filter((reasons) => {
        reasons = reasons.reasons;
        return reasons.some((platform_type) => platform_type.platform_type === constants.STEAM);
      });
    }
  },
  FRIEND_SUGGESTION_DELETE: function handleFriendSuggestionDelete(arg0) {
    const diff = length - 1;
    length = Math.max(0, diff);
    delete tmp2[tmp];
    const values = Object.values(closure_5);
    closure_12 = values.filter((reasons) => {
      reasons = reasons.reasons;
      return reasons.some((platform_type) => platform_type.platform_type === constants.STEAM);
    });
  },
  LOAD_FRIEND_SUGGESTIONS_SUCCESS: function handleLoadFriendSuggestionsSuccess(requestId) {
    if (null != requestId.requestId) {
      if (requestId.requestId !== c11) {
        return false;
      } else {
        c11 = null;
      }
    }
    c7 = false;
    c9 = true;
    c10 = false;
    const mapped = applyDefault.chain(requestId.suggestions).map((contact_names) => {
      if (null != contact_names.contact_names) {
        if (contact_names.contact_names.length >= 2) {
          contact_names = contact_names.contact_names;
          const substr = contact_names.slice(0, 2);
        }
        obj = {
          key: contact_names.suggested_user.id,
          name: null,
          user: null,
          mutualFriendsCount: null,
          contactNames: null,
          reasons: null,
        };
        const firstResult = applyDefault.first(contact_names.reasons);
        let name;
        if (firstResult != null) {
          name = firstResult.name;
        }
        obj.name = name;
        const tmp9 = new UserRecord(contact_names.suggested_user);
        obj.user = tmp9;
        obj.mutualFriendsCount = contact_names.mutual_friends_count;
        obj.contactNames = [];
        obj.reasons = contact_names.reasons;
        return obj;
      }
    });
    const chainResult = applyDefault.chain(requestId.suggestions);
    closure_5 = mapped.keyBy((key) => key.key).value();
    const values = Object.values(closure_5);
    closure_12 = values.filter((reasons) => {
      reasons = reasons.reasons;
      return reasons.some((platform_type) => platform_type.platform_type === constants.STEAM);
    });
    const iter = mapped.keyBy((key) => key.key);
    applyDefault.keys(closure_5).length;
  },
  LOAD_FRIEND_SUGGESTIONS_FAILURE: function handleLoadFriendSuggestionsFailure(requestId) {
    if (null != requestId.requestId) {
      if (requestId.requestId !== c11) {
        return false;
      } else {
        c11 = null;
      }
    }
    c7 = false;
    c10 = true;
  },
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/friend_suggestions/FriendSuggestionStore.tsx");

export default friendSuggestionStore;
export function transformFriendSuggestions(arg0) {
  const mapped = applyDefault.chain(arg0).map((contact_names) => {
    if (null != contact_names.contact_names) {
      if (contact_names.contact_names.length >= 2) {
        contact_names = contact_names.contact_names;
        const substr = contact_names.slice(0, 2);
      }
      obj = {
        key: contact_names.suggested_user.id,
        name: null,
        user: null,
        mutualFriendsCount: null,
        contactNames: null,
        reasons: null,
      };
      const firstResult = applyDefault.first(contact_names.reasons);
      let name;
      if (firstResult != null) {
        name = firstResult.name;
      }
      obj.name = name;
      const tmp9 = new UserRecord(contact_names.suggested_user);
      obj.user = tmp9;
      obj.mutualFriendsCount = contact_names.mutual_friends_count;
      obj.contactNames = [];
      obj.reasons = contact_names.reasons;
      return obj;
    }
  });
  const chainResult = applyDefault.chain(arg0);
  return mapped.keyBy((key) => key.key).value();
}
