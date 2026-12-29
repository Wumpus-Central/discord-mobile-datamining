// discord_app/modules/conjure/collaborators/ConjureActiveUsersStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import PresenceStore from "../../../stores/PresenceStore.tsx";

const require = fn;
function invalidateProjectCache(value) {
  map3.delete(value);
  const iter = Array.from(map4.keys())[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let _HermesInternal = HermesInternal;
    let tmp3 = nextResult;
    if (nextResult.startsWith("" + value + ":")) {
      let deleteResult1 = map4.delete(tmp3);
    }
    continue;
  }
  const arr = Array.from(map4.keys());
}
function setPresenceUser(id, value) {
  value = map1.get(id);
  if (value == null) {
    value = null;
  }
  if (value === value) {
    let flag2 = null != value;
    if (flag2) {
      invalidateProjectCache(value);
      flag2 = true;
    }
    return flag2;
  } else {
    if (null != value) {
      map1.delete(id);
      const value3 = map2.get(value);
      if (value3 != null) {
        value3.delete(id);
      }
      let size;
      if (value3 != null) {
        size = value3.size;
      }
      if (0 === size) {
        map2.delete(value);
      }
      invalidateProjectCache(value);
    }
    if (null != value) {
      const result = map1.set(id, value);
      let value4 = map2.get(value);
      if (null == value4) {
        const _Set = Set;
        set = new Set();
        const result1 = map2.set(value, set);
        value4 = set;
      }
      value4.add(id);
      invalidateProjectCache(value);
    }
    return true;
  }
}
function syncPresenceUser(id) {
  const unfilteredActivities = PresenceStore.getUnfilteredActivities(id);
  const found = unfilteredActivities.find((party) => {
    let result = item10006(closure_1_1[2]).isConjurePresenceActivity(party);
    if (result) {
      party = party.party;
      let id;
      if (party != null) {
        id = party.id;
      }
      result = null != id;
    }
    return result;
  });
  id = undefined;
  if (found != null) {
    const party = found.party;
    if (party != null) {
      id = party.id;
    }
  }
  if (id == null) {
    id = null;
  }
  return setPresenceUser(id, id);
}
function syncPresenceUsers(set) {
  let flag = false;
  while (tmp !== undefined) {
    if (syncPresenceUser(tmp2)) {
      flag = true;
    }
    continue;
  }
  return flag;
}
function rebuildPresenceIndex() {
  set = new Set(PresenceStore.getUserIds());
  let flag = syncPresenceUsers(set);
  const iter = Array.from(map1.keys())[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    let hasItem = set.has(nextResult);
    let tmp5 = !hasItem;
    if (!hasItem) {
      tmp5 = setPresenceUser(tmp3, null);
    }
    if (tmp5) {
      flag = true;
    }
    continue;
  }
  return flag;
}
const StatusTypes = fn(1071).StatusTypes;
let closure_4 = [];
const map = new Map();
const map1 = new Map();
const map2 = new Map();
const map3 = new Map();
const map4 = new Map();
const Store = initializeDefault.Store;
class ConjureActiveUsersStore extends Store {}
const prototype = ConjureActiveUsersStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(PresenceStore);
  rebuildPresenceIndex();
};
prototype["getActiveUserIds"] = function getActiveUserIds(item10006, arg1) {
  closure_0 = item10006;
  closure_1 = arg1;
  value = map.get(item10006);
  if (null != value) {
    return value;
  } else {
    const value4 = map2.get(item10006);
    if (null != value4) {
      if (0 !== value4.size) {
        let value5 = map3.get(item10006);
        if (null == value5) {
          items = [];
          HermesBuiltin.arraySpread(value4, 0);
          let result = map3.set(item10006, items);
          value5 = items;
        }
        if (null == arg1) {
          return value5;
        } else {
          const _HermesInternal = HermesInternal;
          const combined = "" + item10006 + ":" + arg1;
          const value6 = map4.get(combined);
          if (null != value6) {
            return value6;
          } else {
            let found = value5.filter((item) => {
              let tmp3 = PresenceStore.getStatus(item, closure_1) === StatusTypes.OFFLINE;
              if (!tmp3) {
                const unfilteredActivities = PresenceStore.getUnfilteredActivities(item, closure_1);
                const found = unfilteredActivities.find((party) => {
                  let result = item10006(closure_1_1[2]).isConjurePresenceActivity(party);
                  if (result) {
                    party = party.party;
                    let id;
                    if (party != null) {
                      id = party.id;
                    }
                    result = null != id;
                  }
                  return result;
                });
                let id;
                if (found != null) {
                  let party = found.party;
                  if (party != null) {
                    id = party.id;
                  }
                }
                if (id == null) {
                  id = null;
                }
                tmp3 = id === closure_0;
              }
              return tmp3;
            });
            if (0 === found.length) {
              found = closure_4;
            } else if (found.length === value5.length) {
              found = value5;
            }
            const result1 = map4.set(combined, found);
            return found;
          }
        }
      }
    }
    return closure_4;
  }
};
const conjureActiveUsersStore = new ConjureActiveUsersStore(DispatcherDefault, {
  CONJURE_ACTIVE_USERS_SET: function handleActiveUsersSet(projectId) {
    const result = map.set(projectId.projectId, projectId.userIds);
  },
  CONJURE_CHAT_CONN_STATE: function handleChatConnState(connState) {
    let deleteResult = "open" !== connState.connState;
    if (deleteResult) {
      deleteResult = map.delete(tmp);
    }
    return deleteResult;
  },
  CONNECTION_OPEN_SUPPLEMENTAL: rebuildPresenceIndex,
  OVERLAY_INITIALIZE: rebuildPresenceIndex,
  PRESENCES_REPLACE: rebuildPresenceIndex,
  GUILD_CREATE(guild) {
    let presences = guild.guild.presences;
    if (presences == null) {
      presences = [];
    }
    return syncPresenceUsers(presences.map((user) => user.user.id));
  },
  GUILD_DELETE() {
    return syncPresenceUsers(Array.from(map1.keys()));
  },
  GUILD_MEMBER_REMOVE(user) {
    user = user.user;
    let hasItem = map1.has(user.id);
    if (hasItem) {
      const id = user.id;
      const unfilteredActivities = PresenceStore.getUnfilteredActivities(id);
      const found = unfilteredActivities.find((party) => {
        let result = item10006(closure_1_1[2]).isConjurePresenceActivity(party);
        if (result) {
          party = party.party;
          let id;
          if (party != null) {
            id = party.id;
          }
          result = null != id;
        }
        return result;
      });
      let id1;
      if (found != null) {
        const party = found.party;
        if (party != null) {
          id1 = party.id;
        }
      }
      if (id1 == null) {
        id1 = null;
      }
      hasItem = setPresenceUser(id, id1);
    }
    return hasItem;
  },
  PRESENCE_UPDATES(updates) {
    updates = updates.updates;
    return syncPresenceUsers(updates.map((user) => user.user.id));
  },
  THREAD_MEMBER_LIST_UPDATE(members) {
    members = members.members;
    const found = members.filter((presence) => null != presence.presence);
    return syncPresenceUsers(found.map((user_id) => user_id.user_id));
  },
  THREAD_MEMBERS_UPDATE(addedMembers) {
    addedMembers = addedMembers.addedMembers;
    let tmp = null != addedMembers;
    if (tmp) {
      const found = addedMembers.filter((presence) => null != presence.presence);
      tmp = syncPresenceUsers(found.map((userId) => userId.userId));
    }
    return tmp;
  },
  LOGOUT: function handleLogout() {
    let flag = 0 !== map.size;
    if (!flag) {
      flag = 0 !== map1.size;
    }
    if (flag) {
      map.clear();
      map1.clear();
      map2.clear();
      map3.clear();
      map4.clear();
      flag = true;
    }
    return flag;
  },
});
let size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/collaborators/ConjureActiveUsersStore.tsx");

export default conjureActiveUsersStore;
