// discord_app/modules/conjure/collaborators/useConjureOtherActiveUsers.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import conjureProjectMute from "../projects/conjureProjectMute.tsx";
import conjureMessageAuthors from "../chat/conjureMessageAuthors.tsx";
import ListUtils from "../../../utils/ListUtils.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import UserSettingsProtoStore from "../../user_settings/UserSettingsProtoStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureChatStore from "../chat/ConjureChatStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjureActiveUsersStore from "ConjureActiveUsersStore.tsx";

const require = globalThis.__r;

require = fn;
let items = [ConjureProjectStore, ConjureChatStore, UserStore, UserSettingsProtoStore];
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/collaborators/useConjureOtherActiveUsers.tsx");

export default function useConjureOtherActiveUsers(arg0, arg1, subscribePresence) {
  _require = arg0;
  closure_1 = arg1;
  items = [arg0];
  const memo = noop.useMemo(() => {
    items = [closure_0];
    return items;
  }, items);
  subscribePresence = undefined;
  if (subscribePresence != null) {
    subscribePresence = subscribePresence.subscribePresence;
  }
  closure_129_0 = arg1;
  closure_129_1 = memo;
  closure_129_2 = tmp3;
  const items1 = [true === subscribePresence, arg1, memo];
  const stateFromStoresArray = require("initialize").useStateFromStoresArray(
    items,
    () => {
      if (dependencyMap) {
        if (null != closure_0) {
          if (0 !== length.length) {
            currentUser = UserStore.getCurrentUser();
            let id;
            if (currentUser != null) {
              id = currentUser.id;
            }
            const _Set = Set;
            set = new Set();
            const iter = length[Symbol.iterator]();
            const nextResult = iter.next();
            while (iter !== undefined) {
              let tmp12 = nextResult;
              let obj2 = conjureProjectMute;
              if (!obj2.isConjureProjectMuted(UserSettingsProtoStore.settings, nextResult)) {
                let project = ConjureProjectStore.getProject(tmp12);
                if (null != project) {
                  let addResult = set.add(tmp19.owner_user_id);
                }
                let messages = ConjureChatStore.getMessages(tmp12);
                for (const item10045 of messages) {
                  let tmp28 = "user" === item10045.role;
                  if (tmp28) {
                    tmp28 = null != item10045.user_id;
                  }
                  if (tmp28) {
                    let addResult1 = set.add(item10045.user_id);
                  }
                  continue;
                }
              }
              continue;
            }
            if (null != id) {
              set.delete(id);
            }
            items = [];
            HermesBuiltin.arraySpread(set, 0);
            return items.slice(0, 25);
          }
        }
      }
      return [];
    },
    items1,
  );
  closure_129_3 = stateFromStoresArray;
  const items2 = [arg1, stateFromStoresArray];
  const memo1 = noop.useMemo(() => {
    if (null != closure_0) {
      if (length2.length > 0) {
        const obj = {};
        obj[tmp] = tmp2;
      }
      return {};
    }
  }, items2);
  const obj2 = require("initialize");
  const subscribeGuildMembers = require("subscribeGuildMembers").useSubscribeGuildMembers(
    memo1,
    "ConjureOtherActiveUsers",
  );
  const obj3 = require("subscribeGuildMembers");
  const items3 = [ConjureActiveUsersStore];
  const items4 = [arg0, arg1];
  const stateFromStores = require("initialize").useStateFromStores(
    items3,
    () => ConjureActiveUsersStore.getActiveUserIds(closure_0, closure_1),
    items4,
  );
  closure_130_0 = stateFromStores;
  const obj4 = require("initialize");
  const items5 = [UserStore];
  const stateFromStores1 = require("initialize").useStateFromStores(items5, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  closure_130_1 = stateFromStores1;
  const items6 = [stateFromStores, stateFromStores1];
  const effect = noop.useEffect(() => {
    for (const item10006 of closure_0) {
      if (item10006 !== closure_1) {
        let obj = conjureMessageAuthors;
        let messageAuthor = obj.requestMessageAuthor(tmp);
      }
      continue;
    }
  }, items6);
  const obj5 = require("initialize");
  const items7 = [UserStore];
  const items8 = [stateFromStores, stateFromStores1];
  return require("initialize").useStateFromStoresArray(
    items7,
    () => {
      const found = stateFromStoresArray.filter((item) => item !== length);
      const mapped = found.map((item) => user.getUser(item));
      return mapped.filter((item) => null != item);
    },
    items8,
  );
}
export function formatConjureActiveUsersLabel(users) {
  let listSummaryLabel = null;
  if (users.length > 0) {
    listSummaryLabel = ListUtils.getListSummaryLabel(
      users.map((item) => require("UserUtils").getName(item)),
      users.length,
    );
  }
  return listSummaryLabel;
}
export function formatConjureActiveUsersAriaLabel(arr2) {
  let listSummaryLabel = null;
  if (arr2.length > 0) {
    listSummaryLabel = ListUtils.getListSummaryLabel(
      arr2.map((item) => require("UserUtils").getName(item)),
      arr2.length,
    );
  }
  let combined = null;
  if (null != listSummaryLabel) {
    const intl = util.intl;
    const _HermesInternal = HermesInternal;
    combined = "" + intl.string(_modDef4499.pQZqMA) + ": " + listSummaryLabel;
  }
  return combined;
}
export function useConjureOtherActiveUsersForProjects(stateFromStoresArray, id, subscribePresence) {
  _require = stateFromStoresArray;
  subscribePresence = undefined;
  if (subscribePresence != null) {
    subscribePresence = subscribePresence.subscribePresence;
  }
  closure_129_0 = id;
  closure_129_1 = stateFromStoresArray;
  closure_129_2 = tmp2;
  items = [true === subscribePresence, id, stateFromStoresArray];
  stateFromStoresArray = require("initialize").useStateFromStoresArray(
    items,
    () => {
      if (dependencyMap) {
        if (null != closure_0) {
          if (0 !== length.length) {
            currentUser = UserStore.getCurrentUser();
            let id;
            if (currentUser != null) {
              id = currentUser.id;
            }
            const _Set = Set;
            set = new Set();
            const iter = length[Symbol.iterator]();
            const nextResult = iter.next();
            while (iter !== undefined) {
              let tmp12 = nextResult;
              let obj2 = conjureProjectMute;
              if (!obj2.isConjureProjectMuted(UserSettingsProtoStore.settings, nextResult)) {
                let project = ConjureProjectStore.getProject(tmp12);
                if (null != project) {
                  let addResult = set.add(tmp19.owner_user_id);
                }
                let messages = ConjureChatStore.getMessages(tmp12);
                for (const item10045 of messages) {
                  let tmp28 = "user" === item10045.role;
                  if (tmp28) {
                    tmp28 = null != item10045.user_id;
                  }
                  if (tmp28) {
                    let addResult1 = set.add(item10045.user_id);
                  }
                  continue;
                }
              }
              continue;
            }
            if (null != id) {
              set.delete(id);
            }
            items = [];
            HermesBuiltin.arraySpread(set, 0);
            return items.slice(0, 25);
          }
        }
      }
      return [];
    },
    items,
  );
  closure_129_3 = stateFromStoresArray;
  const items1 = [id, stateFromStoresArray];
  const memo = noop.useMemo(() => {
    if (null != closure_0) {
      if (length2.length > 0) {
        const obj = {};
        obj[tmp] = tmp2;
      }
      return {};
    }
  }, items1);
  let obj = require("initialize");
  const subscribeGuildMembers = require("subscribeGuildMembers").useSubscribeGuildMembers(
    memo,
    "ConjureOtherActiveUsers",
  );
  let obj2 = require("subscribeGuildMembers");
  const items2 = [ConjureActiveUsersStore, UserSettingsProtoStore];
  const items3 = [stateFromStoresArray, id];
  const stateFromStoresArray1 = require("initialize").useStateFromStoresArray(
    items2,
    () => {
      if (0 === stateFromStoresArray.length) {
        return [];
      } else {
        const _Set = Set;
        set = new Set();
        for (const item10006 of tmp) {
          let obj = conjureProjectMute;
          if (!obj.isConjureProjectMuted(UserSettingsProtoStore.settings, item10006)) {
            let activeUserIds = ConjureActiveUsersStore.getActiveUserIds(item10006, closure_1);
            for (const item10025 of activeUserIds) {
              let addResult = set.add(item10025);
              continue;
            }
          }
          continue;
        }
        items = [];
        HermesBuiltin.arraySpread(set, 0);
        return items;
      }
    },
    items3,
  );
  closure_130_0 = stateFromStoresArray1;
  const obj3 = require("initialize");
  const items4 = [UserStore];
  const stateFromStores = require("initialize").useStateFromStores(items4, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  closure_130_1 = stateFromStores;
  const items5 = [stateFromStoresArray1, stateFromStores];
  const effect = noop.useEffect(() => {
    for (const item10006 of closure_0) {
      if (item10006 !== closure_1) {
        let obj = conjureMessageAuthors;
        let messageAuthor = obj.requestMessageAuthor(tmp);
      }
      continue;
    }
  }, items5);
  const obj4 = require("initialize");
  const items6 = [UserStore];
  const items7 = [stateFromStoresArray1, stateFromStores];
  return require("initialize").useStateFromStoresArray(
    items6,
    () => {
      const found = stateFromStoresArray.filter((item) => item !== length);
      const mapped = found.map((item) => user.getUser(item));
      return mapped.filter((item) => null != item);
    },
    items7,
  );
}
