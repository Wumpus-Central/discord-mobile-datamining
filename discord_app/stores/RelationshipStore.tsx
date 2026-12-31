// discord_app/stores/RelationshipStore.tsx
import initializeDefault from "../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../Dispatcher.tsx";
import GuildLeaderboardTypes from "../modules/guild_space/gaming_leaderboard/GuildLeaderboardTypes.tsx";
import _slicedToArray from "../../_runtime/metro/00032__.js";
import MessageRecord from "../records/MessageRecord.tsx";
import UserStore from "UserStore.tsx";

require = fn;
function markAllUserIdListsStale() {
  set3.add("friends");
  set3.add("blocked");
  set3.add("ignored");
  set3.add("blockedOrIgnored");
}
function flushStaleUserIdLists() {
  for (const item10005 of set3) {
    closure_21[item10005] = undefined;
    continue;
  }
  set3.clear();
}
function upsertRelationship(id, type) {
  value = map.get(id);
  if (value !== type) {
    if (null != value) {
      const value3 = map1.get(value);
      if (value3 != null) {
        value3.delete(id);
      }
    }
    const result = map.set(id, type);
    const value4 = map1.get(type);
    if (null != value4) {
      value4.add(id);
    } else {
      const _Set = Set;
      items = [id];
      set = new Set(items);
      const result1 = map1.set(type, set);
    }
    if (value === RelationshipTypes.FRIEND) {
      set3.add("friends");
    } else if (value === RelationshipTypes.BLOCKED) {
      set3.add("blocked");
      set3.add("ignored");
      set3.add("blockedOrIgnored");
    }
    if (type === RelationshipTypes.FRIEND) {
      set3.add("friends");
    } else if (type === RelationshipTypes.BLOCKED) {
      set3.add("blocked");
      set3.add("ignored");
      set3.add("blockedOrIgnored");
    }
  }
}
function removeRelationship(arg0) {
  value = map.get(arg0);
  if (null != value) {
    map.delete(arg0);
    const value2 = map1.get(value);
    if (value2 != null) {
      value2.delete(arg0);
    }
    if (value === RelationshipTypes.FRIEND) {
      set3.add("friends");
    } else if (value === tmp3.BLOCKED) {
      set3.add("blocked");
      set3.add("ignored");
      set3.add("blockedOrIgnored");
    }
  }
}
function recountPending() {
  size = set2.size;
  value = map1.get(RelationshipTypes.PENDING_INCOMING);
  let num;
  if (value != null) {
    num = value.size;
  }
  if (num == null) {
    num = 0;
  }
  closure_18 = Math.max(num - size - size, 0);
  closure_16 = closure_16 + 1;
}
function matchesClearFilters(arg0, arr) {
  let tmp = null == arr;
  if (!tmp) {
    tmp = 0 === arr.length;
  }
  if (!tmp) {
    let hasItem = arr.includes(ClearFriendRequestFilters.SPAM);
    if (hasItem) {
      hasItem = set.has(arg0);
    }
    if (!hasItem) {
      let hasItem1 = arr.includes(ClearFriendRequestFilters.IGNORED);
      if (hasItem1) {
        hasItem1 = set2.has(arg0);
      }
      hasItem = hasItem1;
    }
    tmp = hasItem;
  }
  return tmp;
}
const RelationshipTypes = fn(1071).RelationshipTypes;
const ClearFriendRequestFilters = fn(8195).ClearFriendRequestFilters;
const map = new Map();
let set = new Set();
const set1 = new Set();
const set2 = new Set();
let closure_16 = 0;
const dependencyMap = {};
let closure_18 = 0;
let size = 0;
let closure_21 = {
  friends: "AnalyticEvents",
  blocked: "unicodeVersion",
  ignored: "accessibilityRole",
  blockedOrIgnored: "unicodeVersion",
};
const set3 = new Set();
const map1 = new Map();
const Store = initializeDefault.Store;
class RelationshipStore extends Store {}
const prototype = RelationshipStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(UserStore);
};
prototype["isFriend"] = function isFriend(id) {
  let tmp = null != id;
  if (tmp) {
    tmp = map.get(id) === RelationshipTypes.FRIEND;
  }
  return tmp;
};
prototype["isBlockedOrIgnored"] = function isBlockedOrIgnored(id) {
  const self = this;
  return this.isBlocked(id) || self.isIgnored(id);
};
prototype["isBlockedOrIgnoredForMessage"] = function isBlockedOrIgnoredForMessage(message) {
  const self = this;
  return this.isBlockedForMessage(message) || self.isIgnoredForMessage(message);
};
prototype["isBlocked"] = function isBlocked(arg0) {
  let tmp = null != arg0;
  if (tmp) {
    tmp = map.get(arg0) === RelationshipTypes.BLOCKED;
  }
  return tmp;
};
prototype["isBlockedForMessage"] = function isBlockedForMessage(message) {
  const self = this;
  if (null != message.author) {
    if (map.get(message.author.id) === RelationshipTypes.BLOCKED) {
      return true;
    }
  }
  const isBlocked = self.isBlocked;
  if (message instanceof MessageRecord) {
    const interactionMetadata = message.interactionMetadata;
    let id;
    if (interactionMetadata != null) {
      const user2 = interactionMetadata.user;
      if (user2 != null) {
        id = user2.id;
      }
    }
    if (isBlocked(id)) {
      return true;
    }
  } else {
    const interaction_metadata = message.interaction_metadata;
    let id1;
    if (interaction_metadata != null) {
      const user = interaction_metadata.user;
      if (user != null) {
        id1 = user.id;
      }
    }
    if (isBlocked(id1)) {
      return true;
    }
  }
  if (message instanceof MessageRecord) {
    const guildSpaceData = message.guildSpaceData;
    let leaderboard1;
    if (guildSpaceData != null) {
      leaderboard1 = guildSpaceData.leaderboard;
    }
    let leaderboard = leaderboard1;
  } else {
    const guild_space_data = message.guild_space_data;
    if (guild_space_data != null) {
      leaderboard = guild_space_data.leaderboard;
    }
  }
  let someResult = null != leaderboard;
  if (someResult) {
    const guildSpaceLeaderboardUserIds = GuildLeaderboardTypes.getGuildSpaceLeaderboardUserIds(leaderboard);
    someResult = guildSpaceLeaderboardUserIds.some((item) => self.isBlocked(item));
  }
  return someResult;
};
prototype["isIgnored"] = function isIgnored(arg0) {
  let tmp = null != arg0;
  if (tmp) {
    let hasItem = map.get(arg0) !== RelationshipTypes.BLOCKED;
    if (hasItem) {
      hasItem = set1.has(arg0);
    }
    tmp = hasItem;
  }
  return tmp;
};
prototype["isIgnoredForMessage"] = function isIgnoredForMessage(message) {
  const self = this;
  if (null != message.author) {
    if (self.isIgnored(message.author.id)) {
      return true;
    }
  }
  const isIgnored = self.isIgnored;
  if (message instanceof MessageRecord) {
    const interactionMetadata = message.interactionMetadata;
    let id;
    if (interactionMetadata != null) {
      const user2 = interactionMetadata.user;
      if (user2 != null) {
        id = user2.id;
      }
    }
    if (isIgnored(id)) {
      return true;
    }
  } else {
    const interaction_metadata = message.interaction_metadata;
    let id1;
    if (interaction_metadata != null) {
      const user = interaction_metadata.user;
      if (user != null) {
        id1 = user.id;
      }
    }
    if (isIgnored(id1)) {
      return true;
    }
  }
  if (message instanceof MessageRecord) {
    const guildSpaceData = message.guildSpaceData;
    let leaderboard1;
    if (guildSpaceData != null) {
      leaderboard1 = guildSpaceData.leaderboard;
    }
    let leaderboard = leaderboard1;
  } else {
    const guild_space_data = message.guild_space_data;
    if (guild_space_data != null) {
      leaderboard = guild_space_data.leaderboard;
    }
  }
  let someResult = null != leaderboard;
  if (someResult) {
    const guildSpaceLeaderboardUserIds = GuildLeaderboardTypes.getGuildSpaceLeaderboardUserIds(leaderboard);
    someResult = guildSpaceLeaderboardUserIds.some((item) => self.isIgnored(item));
  }
  return someResult;
};
prototype["isUnfilteredPendingIncoming"] = function isUnfilteredPendingIncoming(nextResult) {
  const self = this;
  return (
    map.get(nextResult) === RelationshipTypes.PENDING_INCOMING &&
    !self.isSpam(nextResult) &&
    !self.isIgnored(nextResult)
  );
};
prototype["getPendingCount"] = function getPendingCount() {
  return closure_18;
};
prototype["getSpamCount"] = function getSpamCount() {
  return size;
};
prototype["getPendingIgnoredCount"] = function getPendingIgnoredCount() {
  return size;
};
prototype["getOutgoingCount"] = function getOutgoingCount() {
  value = map1.get(RelationshipTypes.PENDING_OUTGOING);
  let num;
  if (value != null) {
    num = value.size;
  }
  if (num == null) {
    num = 0;
  }
  return num;
};
prototype["getFriendCount"] = function getFriendCount() {
  value = map1.get(RelationshipTypes.FRIEND);
  let num;
  if (value != null) {
    num = value.size;
  }
  if (num == null) {
    num = 0;
  }
  return num;
};
prototype["getRelationshipCount"] = function getRelationshipCount() {
  return map.size;
};
prototype["getMutableRelationships"] = function getMutableRelationships() {
  return map;
};
prototype["getVersion"] = function getVersion() {
  return closure_16;
};
prototype["isSpam"] = function isSpam(arg0) {
  return set.has(arg0);
};
prototype["getRelationshipType"] = function getRelationshipType(arg0) {
  let NONE = map.get(arg0);
  if (null == NONE) {
    NONE = RelationshipTypes.NONE;
  }
  return NONE;
};
prototype["getNickname"] = function getNickname(arg0) {
  return obj2[arg0];
};
prototype["getSince"] = function getSince(userId) {
  return obj3[userId];
};
prototype["getSinces"] = function getSinces() {
  return obj3;
};
prototype["getNote"] = function getNote(arg0) {
  return obj4[arg0];
};
prototype["getFriendIDs"] = function getFriendIDs() {
  if (null == closure_21.friends) {
    items = map1.get(RelationshipTypes.FRIEND);
    if (items == null) {
      items = [];
    }
    closure_21.friends = Array.from(items);
  }
  return closure_21.friends;
};
prototype["getBlockedIDs"] = function getBlockedIDs() {
  if (null == closure_21.blocked) {
    items = map1.get(RelationshipTypes.BLOCKED);
    if (items == null) {
      items = [];
    }
    closure_21.blocked = Array.from(items);
  }
  return closure_21.blocked;
};
prototype["getIgnoredIDs"] = function getIgnoredIDs() {
  const self = this;
  if (null == closure_21.ignored) {
    const _Array = Array;
    closure_21.ignored = Array.from(set1.values()).filter((item) => self.isIgnored(item));
    const arr = Array.from(set1.values());
  }
  return closure_21.ignored;
};
prototype["getBlockedOrIgnoredIDs"] = function getBlockedOrIgnoredIDs() {
  let tmp = closure_21;
  if (null == closure_21.blockedOrIgnored) {
    const _Set = Set;
    set = new Set(set1);
    value = map1.get(RelationshipTypes.BLOCKED);
    if (null != value) {
      for (const item10019 of value) {
        let addResult = set.add(item10019);
        continue;
      }
    }
    closure_21.blockedOrIgnored = set;
    tmp = closure_21;
  }
  return tmp.blockedOrIgnored;
};
prototype["getOriginApplicationId"] = function getOriginApplicationId(id) {
  return obj5[id];
};
prototype["isStranger"] = function isStranger(userId) {
  if (null != dependencyMap[userId]) {
    const _Date = Date;
    if (dependencyMap[userId].expiry < Date.now()) {
      delete tmp[tmp2];
    } else {
      return dependencyMap[userId].isStranger;
    }
  }
};
RelationshipStore.displayName = "RelationshipStore";
const relationshipStore = new RelationshipStore(DispatcherDefault, {
  CONNECTION_OPEN: function handleConnectionOpen(relationships) {
    map.clear();
    map1.clear();
    set1.clear();
    set.clear();
    set2.clear();
    set3.add("friends");
    set3.add("blocked");
    set3.add("ignored");
    set3.add("blockedOrIgnored");
    closure_17 = {};
    relationships = relationships.relationships;
    const item = relationships.forEach((id) => {
      upsertRelationship(id.id, id.type);
      if (null != id.nickname) {
        obj2[id.id] = id.nickname;
      }
      if (null != id.since) {
        obj3[id.id] = id.since;
      }
      if (null != id.note) {
        obj4[id.id] = id.note;
      }
      if (id.is_spam_request) {
        set.add(id.id);
      }
      if (null != id.origin_application_id) {
        obj5[id.id] = id.origin_application_id;
      }
      if (id.user_ignored) {
        id = id.id;
        if (!set2.has(id)) {
          set2.add(id);
          set4.add("ignored");
          set4.add("blockedOrIgnored");
        }
        if (id.type === constants.PENDING_INCOMING) {
          set3.add(id.id);
        }
      }
    });
    flushStaleUserIdLists();
    size = set2.size;
    value = map1.get(RelationshipTypes.PENDING_INCOMING);
    let num;
    if (value != null) {
      num = value.size;
    }
    if (num == null) {
      num = 0;
    }
    closure_18 = Math.max(num - size - size, 0);
    closure_16 = closure_16 + 1;
  },
  OVERLAY_INITIALIZE: function handleOverlayInitialize(arg0) {
    map.clear();
    map1.clear();
    markAllUserIdListsStale();
    while (tmp4 !== undefined) {
      let tmp7 = _slicedToArray(tmp5, 2);
      let tmp9 = upsertRelationship(tmp7[0], tmp7[1]);
      continue;
    }
    flushStaleUserIdLists();
    recountPending();
    tmp4 = arg0.relationships[Symbol.iterator]();
  },
  RELATIONSHIP_ADD: function handleRelationshipAdd(relationship) {
    value = map.get(relationship.relationship.id);
    upsertRelationship(relationship.relationship.id, relationship.relationship.type);
    if (null != relationship.relationship.nickname) {
      const obj = {};
      const merged = Object.assign(obj2);
      obj[relationship.relationship.id] = relationship.relationship.nickname;
      obj2 = obj;
    }
    if (null != relationship.relationship.since) {
      obj2 = {};
      const merged1 = Object.assign(obj3);
      obj2[relationship.relationship.id] = relationship.relationship.since;
      obj3 = obj2;
    }
    if (null != relationship.relationship.note) {
      obj3 = {};
      const merged2 = Object.assign(obj4);
      obj3[relationship.relationship.id] = relationship.relationship.note;
      obj4 = obj3;
    }
    if (null != relationship.relationship.originApplicationId) {
      obj4 = {};
      const merged3 = Object.assign(obj5);
      obj4[relationship.relationship.id] = relationship.relationship.originApplicationId;
      obj5 = obj4;
    }
    obj5 = set;
    if (relationship.relationship.isSpamRequest) {
      obj5.add(relationship.relationship.id);
    } else {
      obj5.delete(relationship.relationship.id);
    }
    const id = relationship.relationship.id;
    if (relationship.relationship.userIgnored) {
      if (!set1.has(id)) {
        set1.add(id);
        set3.add("ignored");
        set3.add("blockedOrIgnored");
      }
      if (relationship.relationship.type === RelationshipTypes.PENDING_INCOMING) {
        set2.add(relationship.relationship.id);
      } else if (relationship.relationship.type === tmp27.FRIEND) {
        set2.delete(relationship.relationship.id);
      }
    } else {
      if (set1.delete(id)) {
        set3.add("ignored");
        set3.add("blockedOrIgnored");
      }
      set2.delete(relationship.relationship.id);
    }
    flushStaleUserIdLists();
    size = set2.size;
    const value2 = map1.get(RelationshipTypes.PENDING_INCOMING);
    let num;
    if (value2 != null) {
      num = value2.size;
    }
    if (num == null) {
      num = 0;
    }
    closure_18 = Math.max(num - size - size, 0);
    closure_16 = closure_16 + 1;
    if (tmp35) {
      const obj8 = { type: "FRIEND_REQUEST_ACCEPTED", user: relationship.relationship.user };
      DispatcherDefault.dispatch(obj8);
    }
    tmp35 = relationship.relationship.type === RelationshipTypes.FRIEND && value === RelationshipTypes.PENDING_OUTGOING;
  },
  RELATIONSHIP_REMOVE: function handleRelationshipRemove(relationship) {
    const id = relationship.relationship.id;
    value = map.get(id);
    if (null != value) {
      map.delete(id);
      const value3 = map1.get(value);
      if (value3 != null) {
        value3.delete(id);
      }
      if (value === RelationshipTypes.FRIEND) {
        set3.add("friends");
      } else if (value === tmp5.BLOCKED) {
        set3.add("blocked");
        set3.add("ignored");
        set3.add("blockedOrIgnored");
      }
    }
    if (null != obj2[relationship.relationship.id]) {
      obj2 = {};
      const merged = Object.assign(obj2);
      const id2 = relationship.relationship.id;
      delete tmp2[tmp];
    }
    if (null != obj3[relationship.relationship.id]) {
      obj3 = {};
      const merged1 = Object.assign(obj3);
      const id3 = relationship.relationship.id;
      delete tmp2[tmp];
    }
    if (null != obj4[relationship.relationship.id]) {
      obj4 = {};
      const merged2 = Object.assign(obj4);
      const id4 = relationship.relationship.id;
      delete tmp2[tmp];
    }
    if (null != obj5[relationship.relationship.id]) {
      obj5 = {};
      const merged3 = Object.assign(obj5);
      const id5 = relationship.relationship.id;
      delete tmp2[tmp];
    }
    if (!relationship.relationship.userIgnored) {
      if (set1.delete(relationship.relationship.id)) {
        set3.add("ignored");
        set3.add("blockedOrIgnored");
      }
    }
    set2.delete(relationship.relationship.id);
    set.delete(relationship.relationship.id);
    flushStaleUserIdLists();
    size = set2.size;
    const value4 = map1.get(RelationshipTypes.PENDING_INCOMING);
    let num;
    if (value4 != null) {
      num = value4.size;
    }
    if (num == null) {
      num = 0;
    }
    closure_18 = Math.max(num - size - size, 0);
    closure_16 = closure_16 + 1;
  },
  RELATIONSHIP_UPDATE: function handleRelationshipUpdate(relationship) {
    relationship = relationship.relationship;
    upsertRelationship(relationship.id, relationship.type);
    if (null == relationship.since) {
      const id = relationship.id;
      delete tmp2[tmp];
    } else {
      obj3[relationship.id] = relationship.since;
    }
    if (null == relationship.nickname) {
      const id2 = relationship.id;
      delete tmp2[tmp];
    } else {
      set1[relationship.id] = relationship.nickname;
    }
    if (null == relationship.note) {
      const id3 = relationship.id;
      delete tmp2[tmp];
    } else {
      obj4[relationship.id] = relationship.note;
    }
    if (relationship.isSpamRequest) {
      set.add(relationship.id);
    } else {
      set.delete(relationship.id);
    }
    if (null != dependencyMap[relationship.id]) {
      const id4 = relationship.id;
      delete tmp3[tmp2];
    }
    if (null == relationship.originApplicationId) {
      const id5 = relationship.id;
      delete tmp3[tmp2];
    } else {
      obj5[relationship.id] = relationship.originApplicationId;
    }
    const id6 = relationship.id;
    if (relationship.userIgnored) {
      if (!set1.has(id6)) {
        set1.add(id6);
        set3.add("ignored");
        set3.add("blockedOrIgnored");
      }
      if (relationship.type === RelationshipTypes.PENDING_INCOMING) {
        set2.add(relationship.id);
      }
    } else {
      if (set1.delete(id6)) {
        set3.add("ignored");
        set3.add("blockedOrIgnored");
      }
      set2.delete(relationship.id);
    }
    flushStaleUserIdLists();
    size = set2.size;
    value = map1.get(RelationshipTypes.PENDING_INCOMING);
    let num;
    if (value != null) {
      num = value.size;
    }
    if (num == null) {
      num = 0;
    }
    closure_18 = Math.max(num - size - size, 0);
    closure_16 = closure_16 + 1;
  },
  RELATIONSHIP_PENDING_INCOMING_REMOVED: function handlePendingIncomingRemoved(arg0) {
    let flag = false;
    const keys = map.keys();
    const iter = keys[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp6 = nextResult;
      let tmp9 = map.get(nextResult) === RelationshipTypes.PENDING_INCOMING;
      if (tmp9) {
        tmp9 = matchesClearFilters(tmp6, tmp3);
      }
      if (tmp9) {
        let tmp14 = removeRelationship(tmp6);
        let deleteResult = set.delete(tmp6);
        let deleteResult1 = set2.delete(tmp6);
        delete tmp[tmp2];
        flag = true;
      }
      continue;
    }
    if (flag) {
      flushStaleUserIdLists();
      recountPending();
    } else {
      return false;
    }
  },
  RELATIONSHIP_IGNORE_USER_SUCCESS: function handleIgnoreUserSuccess(userId) {
    userId = userId.userId;
    if (!set1.has(userId)) {
      set1.add(userId);
      set3.add("ignored");
      set3.add("blockedOrIgnored");
    }
    if (map.get(userId) === RelationshipTypes.PENDING_INCOMING) {
      set2.add(userId);
    }
    flushStaleUserIdLists();
    size = set2.size;
    value = map1.get(RelationshipTypes.PENDING_INCOMING);
    let num;
    if (value != null) {
      num = value.size;
    }
    if (num == null) {
      num = 0;
    }
    closure_18 = Math.max(num - size - size, 0);
    closure_16 = closure_16 + 1;
  },
  RELATIONSHIP_UNIGNORE_USER_SUCCESS: function handleUnignoreUserSuccess(userId) {
    userId = userId.userId;
    if (set1.delete(userId)) {
      set3.add("ignored");
      set3.add("blockedOrIgnored");
    }
    set2.delete(userId);
    flushStaleUserIdLists();
    size = set2.size;
    value = map1.get(RelationshipTypes.PENDING_INCOMING);
    let num;
    if (value != null) {
      num = value.size;
    }
    if (num == null) {
      num = 0;
    }
    closure_18 = Math.max(num - size - size, 0);
    closure_16 = closure_16 + 1;
  },
  UPDATE_STRANGER_STATUS: function handleUpdateStrangerStatus(isStranger) {
    closure_17[isStranger.userId] = { expiry: Date.now() + 300000, isStranger: isStranger.isStranger };
  },
});
size = fn(2);
let result = size.fileFinishedImporting("stores/RelationshipStore.tsx");

export default relationshipStore;
