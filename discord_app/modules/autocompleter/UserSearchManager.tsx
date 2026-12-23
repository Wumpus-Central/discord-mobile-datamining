// discord_app/modules/autocompleter/UserSearchManager.tsx
import SnowflakeUtilsDefault from "../../utils/SnowflakeUtils.tsx";
import applyDefault from "../../../_runtime/00012_apply.js";
import Constants from "../../Constants.tsx";
import SentryUtilsDefault from "../../utils/SentryUtils.native.tsx";
import GlobalUtils from "../../utils/GlobalUtils.tsx";
import FlagUtilsAll from "../../../discord_common/js/shared/utils/FlagUtils.tsx";
import ChannelRecord from "../../records/ChannelRecord.tsx";
import UserUtilsDefault from "../../utils/UserUtils.tsx";
import UserSearchWorkerManager from "native/UserSearch.worker.tsx";
import UserRecord from "../../records/UserRecord.tsx";
import ChannelStore from "../../stores/ChannelStore.tsx";
import GuildMemberStore from "../../stores/GuildMemberStore.tsx";
import RelationshipStore from "../../stores/RelationshipStore.tsx";
import UserStore from "../../stores/UserStore.tsx";
import AutomaticLifecycleManager from "../../lib/AutomaticLifecycleManager.tsx";
import size from "../../../_runtime/metro/00002__.js";

function getTransformedUser(user) {
  if (null != user) {
    if (!RelationshipStore.isBlockedOrIgnored(user.id)) {
      const obj = { id: user.id, username: null, nicknames: null };
      if ("0" !== user.discriminator) {
        const _HermesInternal = HermesInternal;
        let username = "" + user.username + "#" + user.discriminator;
      } else {
        username = user.username;
      }
      obj.username = username;
      obj.nicknames = {};
      if (null != obj2.getGlobalName(user)) {
        obj.globalName = user.globalName;
      }
      if (user.bot) {
        obj.isBot = true;
      }
      if (user instanceof UserRecord) {
        let isProvisional = user.isProvisional;
      } else {
        isProvisional = "flags" in user;
        if (isProvisional) {
          let num = user.flags;
          if (num == null) {
            num = 0;
          }
          isProvisional = FlagUtilsAll.hasFlag(num, UserFlags.PROVISIONAL_ACCOUNT);
        }
      }
      obj.isProvisional = isProvisional;
      if (RelationshipStore.isFriend(user.id)) {
        obj.isFriend = true;
        obj.friendNickname = RelationshipStore.getNickname(user.id);
      }
      if (user instanceof UserRecord) {
        let isStaffResult = user.isStaff();
      } else {
        isStaffResult = "flags" in user;
        if (isStaffResult) {
          let num2 = user.flags;
          if (num2 == null) {
            num2 = 0;
          }
          isStaffResult = FlagUtilsAll.hasFlag(num2, UserFlags.STAFF);
        }
      }
      obj.isStaff = isStaffResult;
      return obj;
    }
  }
  return null;
}
function setNick(nicknames, id, nick) {
  if (null != nicknames) {
    let tmp2 = null;
    if (null != nick) {
      tmp2 = null;
      if ("" !== nick) {
        tmp2 = nick;
      }
    }
    nicknames.nicknames[id] = tmp2;
  }
}
function getDMUpdates(channel) {
  closure_0 = channel;
  items = [];
  if (null != channel) {
    if (isPrivate(channel.type)) {
      let recipients = channel.recipients;
      if (undefined === recipients) {
        recipients = [];
      }
      const item = recipients.forEach((item) => {
        const tmp = getTransformedUser(authStore.getUser(item));
        if (null != channel) {
          if (null != tmp) {
            tmp.nicknames[tmp2] = null;
          }
        }
        items.push(tmp);
      });
      return items;
    }
  }
  return items;
}
function updateMembersList(members, guildId) {
  closure_0 = guildId;
  items = [];
  const item = members.forEach((user) => {
    const tmp = closure_2_12(user.user);
    if (null != tmp) {
      const nick = user.nick;
      if (null != tmp) {
        let tmp3 = null;
        if (null != nick) {
          tmp3 = null;
          if ("" !== nick) {
            tmp3 = nick;
          }
        }
        tmp.nicknames[tmp2] = tmp3;
      }
      items.push(tmp);
    }
  });
  return items;
}
function getUsersFromMessage(arg0) {
  ({ message, nicknameContextId } = arg0);
  nicknameContextId = undefined;
  items = undefined;
  const channel = ChannelStore.getChannel(message.channel_id);
  if (null != nicknameContextId) {
    items = [];
    if (null != message.author) {
      const tmp6 = getTransformedUser(message.author);
      if (null != tmp6) {
        items.push(tmp6);
        if (null != nicknameContextId) {
          if (null != tmp6) {
            tmp6.nicknames[nicknameContextId] = null;
          }
        }
      }
    }
    const mentions = message.mentions;
    if (mentions != null) {
      const item = mentions.forEach((item) => {
        const tmp = getTransformedUser(item);
        if (null != tmp) {
          items.push(tmp);
          if (null != nicknameContextId) {
            if (null != tmp) {
              tmp.nicknames[tmp4] = null;
            }
          }
        }
      });
    }
    return items;
  } else {
    let isPrivateResult;
    if (channel != null) {
      isPrivateResult = channel.isPrivate();
    }
    if (true === isPrivateResult) {
      let id;
      if (channel != null) {
        id = channel.id;
      }
      let guildId = id;
    } else if (channel != null) {
      guildId = channel.getGuildId();
    }
  }
}
const isPrivate = ChannelRecord.isPrivate;
const UserFlags = Constants.UserFlags;
const constants = {
  UPDATE_USERS: "UPDATE_USERS",
  USER_RESULTS: "USER_RESULTS",
  QUERY_SET: "QUERY_SET",
  QUERY_CLEAR: "QUERY_CLEAR",
  REQUEST_DEBUG_STATE: "REQUEST_DEBUG_STATE",
  DEBUG_STATE: "DEBUG_STATE",
};
class UserSearchContext {
  constructor(arg0, arg1) {
    num = importDefault;
    if (importDefault === undefined) {
      num = 10;
    }
    obj = Object.create(new.target.prototype);
    closure_0 = obj;
    obj.handleMessages = function handleMessages(data) {
      data = data.data;
      let tmp = null != data;
      if (tmp) {
        tmp = data.type === constants.USER_RESULTS;
      }
      if (tmp) {
        tmp = data.uuid === obj._uuid;
      }
      if (tmp) {
        if (false !== obj._currentQuery) {
          obj._callback(data.payload);
        }
        if (null != obj._currentQuery) {
          obj._currentQuery = null;
        }
        obj._setNextQuery();
      }
    };
    obj._worker = global;
    obj2 = closure_0(closure_3[9]);
    obj._uuid = obj2.v4();
    obj._callback = require;
    obj._limit = num;
    obj._currentQuery = null;
    obj._nextQuery = null;
    obj._subscribed = false;
    subscription = obj.subscribe();
    return obj;
  }
}
const prototype = UserSearchContext.prototype;
prototype["setLimit"] = function setLimit(_limit) {
  this._limit = _limit;
  if (null != this._nextQuery) {
    this._nextQuery.limit = _limit;
  }
};
prototype["subscribe"] = function subscribe() {
  const self = this;
  if (!tmp) {
    const _worker = self._worker;
    const listener = _worker.addEventListener("message", self.handleMessages, false);
    self._subscribed = true;
    self._setNextQuery();
  }
};
prototype["unsubscribe"] = function unsubscribe() {
  const self = this;
  if (tmp) {
    const _worker = self._worker;
    const removed = _worker.removeEventListener("message", self.handleMessages, false);
    self._subscribed = false;
  }
};
prototype["destroy"] = function destroy() {
  this.clearQuery();
  this.unsubscribe();
};
prototype["clearQuery"] = function clearQuery() {
  const self = this;
  this._currentQuery = false;
  this._nextQuery = null;
  if (tmp) {
    const _worker = self._worker;
    const obj = { uuid: self._uuid, type: constants.QUERY_CLEAR };
    _worker.postMessage(obj);
  }
  tmp = null != this._worker && self._subscribed;
};
prototype["hasQueuedQuery"] = function hasQueuedQuery() {
  return null != this._nextQuery;
};
prototype["setQuery"] = function setQuery(query) {
  ({ boosters, boosterFallback } = query);
  const obj = {
    query: query.query,
    filters: query.filters,
    blacklist: query.blacklist,
    boosters: null,
    boosterFallback: null,
    limit: null,
  };
  if (boosters == null) {
    boosters = {};
  }
  obj.boosters = boosters;
  if (boosterFallback == null) {
    boosterFallback = 1;
  }
  obj.boosterFallback = boosterFallback;
  obj.limit = this._limit;
  this._nextQuery = obj;
  this._setNextQuery();
};
prototype["_setNextQuery"] = function _setNextQuery() {
  const self = this;
  let tmp = null != this._currentQuery;
  if (tmp) {
    tmp = false !== self._currentQuery;
  }
  if (!tmp) {
    tmp = null == self._nextQuery;
  }
  if (!tmp) {
    if (null != self._worker) {
      if (self._subscribed) {
        self._currentQuery = self._nextQuery;
        self._nextQuery = null;
        const _worker = self._worker;
        const action = { uuid: self._uuid, type: constants.QUERY_SET, payload: self._currentQuery };
        _worker.postMessage(action);
      }
    }
    if (!self._subscribed) {
      const subscription = self.subscribe();
    }
  }
};
class UserSearchManager extends tmp2 {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    applyArgumentsResult.actions = {
      LOGOUT() {
        return applyArgumentsResult._handleLogout();
      },
      POST_CONNECTION_OPEN() {
        return applyArgumentsResult._handleConnectionOpen();
      },
      CONNECTION_OPEN_SUPPLEMENTAL(guilds) {
        return applyArgumentsResult._handleConnectionOpenSupplemental(guilds);
      },
      OVERLAY_INITIALIZE(arg0) {
        return applyArgumentsResult._handleOverlayInitialize(arg0);
      },
      CURRENT_USER_UPDATE(user) {
        return applyArgumentsResult._handleCurrentUserUpdate(user);
      },
      GUILD_CREATE(guild) {
        return applyArgumentsResult._handleGuildCreate(guild);
      },
      GUILD_MEMBERS_CHUNK_BATCH(arg0) {
        return applyArgumentsResult._handleGuildMembersChunkBatch(arg0);
      },
      GUILD_MEMBER_ADD(nick) {
        return applyArgumentsResult._handleGuildMemberUpdate(nick);
      },
      GUILD_MEMBER_UPDATE(nick) {
        return applyArgumentsResult._handleGuildMemberUpdate(nick);
      },
      RELATIONSHIP_ADD(relationship) {
        return applyArgumentsResult._handleRelationshipAdd(relationship);
      },
      RELATIONSHIP_UPDATE(relationship) {
        return applyArgumentsResult._handleRelationshipUpdate(relationship);
      },
      RELATIONSHIP_REMOVE(relationship) {
        return applyArgumentsResult._handleRelationshipRemove(relationship);
      },
      CHANNEL_CREATE(channel) {
        return applyArgumentsResult._handleDMCreate(channel);
      },
      CHANNEL_UPDATES(arg0) {
        return applyArgumentsResult._handleDMUpdates(arg0);
      },
      CHANNEL_RECIPIENT_ADD(isMember) {
        return applyArgumentsResult._handleRecipientChanges(isMember);
      },
      PASSIVE_UPDATE_V2(arg0) {
        return applyArgumentsResult._handlePassiveUpdateV2(arg0);
      },
      THREAD_LIST_SYNC(arg0) {
        return applyArgumentsResult._handleThreadListSync(arg0);
      },
      LOAD_FORUM_POSTS(guildId) {
        return applyArgumentsResult._handleLoadForumPosts(guildId);
      },
      LOAD_MESSAGES_SUCCESS(messages) {
        return applyArgumentsResult._handleLoadMessagesSuccess(messages);
      },
      SEARCH_MESSAGES_SUCCESS(data) {
        return applyArgumentsResult._handleSearchMessagesSuccess(data);
      },
      LOAD_THREADS_SUCCESS(guildId) {
        return applyArgumentsResult._handleLoadThreadsSuccess(guildId);
      },
      LOAD_ARCHIVED_THREADS_SUCCESS(guildId) {
        return applyArgumentsResult._handleLoadThreadsSuccess(guildId);
      },
      LOAD_PINNED_MESSAGES_SUCCESS(pins) {
        return applyArgumentsResult._handleLoadPinnedMessagesSuccess(pins);
      },
      GUILD_SCHEDULED_EVENT_USERS_FETCH_SUCCESS(arg0) {
        return applyArgumentsResult._handleGuildScheduledEventUsersFetchSuccess(arg0);
      },
      MESSAGE_CREATE(message) {
        return applyArgumentsResult._handleMessageCreateOrUpdate(message);
      },
      MESSAGE_UPDATE(message) {
        return applyArgumentsResult._handleMessageCreateOrUpdate(message);
      },
    };
    applyArgumentsResult._handleLogout = function _handleLogout() {
      applyArgumentsResult.rebootWebworker();
    };
    applyArgumentsResult._handleConnectionOpen = function _handleConnectionOpen() {
      const timerId = setTimeout(() => {
        const currentUser = authStore.getCurrentUser();
        if (null != currentUser) {
          const tmp11 = getTransformedUser(currentUser);
          const obj3 = {};
          obj3[tmp11.id] = tmp11;
          const _Object2 = Object;
          const values = Object.values(authStore.getUsers());
          const item = values.forEach((id) => {
            obj3[id.id] = closure_2_12(id);
          });
          mutableAllGuildsAndMembers = mutableAllGuildsAndMembers.getMutableAllGuildsAndMembers();
          for (const key10004 in mutableAllGuildsAndMembers) {
            let keys = Object.keys();
            if (keys === undefined) {
              continue;
            } else {
              let tmp3 = keys[tmp];
              while (tmp3 !== undefined) {
                let tmp20 = obj3[tmp3];
                let tmp21 = mutableAllGuildsAndMembers[key10004][tmp3];
                let nick;
                if (tmp21 != null) {
                  nick = tmp21.nick;
                }
                if (nick == null) {
                  let obj2 = UserUtilsDefault;
                  nick = obj2.getGlobalName(tmp20);
                }
                if (null == tmp20) {
                  continue;
                } else {
                  if (null == tmp20) {
                    continue;
                  } else {
                    let tmp7 = null;
                    if (null != nick) {
                      tmp7 = null;
                      if ("" !== nick) {
                        tmp7 = nick;
                      }
                    }
                    tmp20.nicknames[key10004] = tmp7;
                    continue;
                  }
                  continue;
                }
                continue;
              }
            }
            continue;
          }
          const _Object = Object;
          closure_1_0.updateUsers(Object.values(obj3), "connection_open");
        }
      }, 3000);
    };
    applyArgumentsResult._handleConnectionOpenSupplemental = function _handleConnectionOpenSupplemental(guilds) {
      guilds = guilds.guilds;
      const timerId = setTimeout(() => {
        applyDefault.flatMap(guilds, (arg0) => {
          ({ members, id: closure_0 } = arg0);
          items = [];
          const item = members.forEach((user) => {
            const tmp = closure_2_12(user.user);
            if (null != tmp) {
              const nick = user.nick;
              if (null != tmp) {
                let tmp3 = null;
                if (null != nick) {
                  tmp3 = null;
                  if ("" !== nick) {
                    tmp3 = nick;
                  }
                }
                tmp.nicknames[tmp2] = tmp3;
              }
              items.push(tmp);
            }
          });
          return items;
        });
        items = [
          ...applyDefault.flatMap(guilds, (activity_instances) => {
            closure_0 = activity_instances;
            items = [];
            activity_instances = activity_instances.activity_instances;
            if (activity_instances != null) {
              let item = activity_instances.forEach((participants) => {
                participants = participants.participants;
                const item = participants.forEach((member) => {
                  member = member.member;
                  if (null != member) {
                    const tmp2 = closure_2_12(member.user);
                    if (null != tmp2) {
                      const nick = member.nick;
                      if (null != tmp2) {
                        let tmp5 = null;
                        if (null != nick) {
                          tmp5 = null;
                          if ("" !== nick) {
                            tmp5 = nick;
                          }
                        }
                        tmp2.nicknames[tmp4] = tmp5;
                      }
                      items.push(tmp2);
                    }
                  }
                });
              });
            }
            return items;
          }),
        ];
        applyArgumentsResult.updateUsers(items, "connection_open_supplemental");
      }, 3000);
    };
    applyArgumentsResult._handleOverlayInitialize = function _handleOverlayInitialize(arg0) {
      ({ users, guildMembers } = arg0);
      const map = new Map();
      const iter = users[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let result = map.set(nextResult.id, getTransformedUser(nextResult));
        continue;
      }
      const keys = SnowflakeUtilsDefault.keys(guildMembers);
      const iter2 = keys[Symbol.iterator]();
      const nextResult1 = iter2.next();
      while (iter2 !== undefined) {
        let tmp7 = guildMembers[nextResult1];
        let tmp8 = tmp7;
        if (null != tmp7) {
          let obj3 = SnowflakeUtilsDefault;
          let keys1 = obj3.keys(tmp8);
          for (const item10043 of keys1) {
            value = map.get(item10043);
            let tmp12 = value;
            let tmp14 = tmp8[item10043];
            let tmp15 = null != value;
            if (tmp15) {
              tmp15 = null != tmp14;
            }
            if (tmp15) {
              tmp15 = null != tmp14.nick;
            }
            if (tmp15) {
              let tmp22 = setNick(tmp12, tmp6, tmp14.nick);
              let result1 = map.set(item10043, tmp12);
            }
            continue;
          }
        }
        continue;
      }
      applyArgumentsResult.updateUsers(Array.from(map.values()), "overlay_initialize");
      map.clear();
    };
    applyArgumentsResult._handleCurrentUserUpdate = function _handleCurrentUserUpdate(user) {
      const tmp = getTransformedUser(user.user);
      if (null != tmp) {
        items = [tmp];
        applyArgumentsResult.updateUsers(items, "current_user_update");
      }
    };
    applyArgumentsResult._handleGuildCreate = function _handleGuildCreate(guild) {
      guild = guild.guild;
      const members = guild.members;
      const id = guild.id;
      items = [];
      const item = members.forEach((user) => {
        const tmp = closure_2_12(user.user);
        if (null != tmp) {
          const nick = user.nick;
          if (null != tmp) {
            let tmp3 = null;
            if (null != nick) {
              tmp3 = null;
              if ("" !== nick) {
                tmp3 = nick;
              }
            }
            tmp.nicknames[tmp2] = tmp3;
          }
          items.push(tmp);
        }
      });
      applyArgumentsResult.updateUsers(items, "guild_create");
    };
    applyArgumentsResult._handleGuildMembersChunkBatch = function _handleGuildMembersChunkBatch(arg0) {
      items = [];
      const iter = arg0.chunks[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let push = items.push;
        let items1 = [];
        let arraySpreadResult = HermesBuiltin.arraySpread(updateMembersList(nextResult.members, nextResult.guildId), 0);
        let applyResult = HermesBuiltin.apply(items1, items);
        continue;
      }
      applyArgumentsResult.updateUsers(items, "guild_members_chunk_batch");
    };
    applyArgumentsResult._handleGuildMemberUpdate = function _handleGuildMemberUpdate(nick) {
      nick = nick.nick;
      const tmp = getTransformedUser(nick.user);
      if (null != tmp) {
        if (null != tmp) {
          let tmp2 = null;
          if (null != nick) {
            tmp2 = null;
            if ("" !== nick) {
              tmp2 = nick;
            }
          }
          tmp.nicknames[nick.guildId] = tmp2;
        }
        items = [tmp];
        applyArgumentsResult.updateUsers(items, "guild_member_update");
      }
    };
    applyArgumentsResult._handlePassiveUpdateV2 = function _handlePassiveUpdateV2(arg0) {
      ({ members, guildId: closure_0 } = arg0);
      items = [];
      const item = members.forEach((user) => {
        const tmp = closure_2_12(user.user);
        if (null != tmp) {
          const nick = user.nick;
          if (null != tmp) {
            let tmp3 = null;
            if (null != nick) {
              tmp3 = null;
              if ("" !== nick) {
                tmp3 = nick;
              }
            }
            tmp.nicknames[tmp2] = tmp3;
          }
          items.push(tmp);
        }
      });
      applyArgumentsResult.updateUsers(items, "passive_update_v2");
    };
    applyArgumentsResult._handleRelationshipAdd = function _handleRelationshipAdd(relationship) {
      items = [getTransformedUser(relationship.relationship.user)];
      applyArgumentsResult.updateUsers(items, "relationship_add");
    };
    applyArgumentsResult._handleRelationshipUpdate = function _handleRelationshipUpdate(relationship) {
      items = [getTransformedUser(UserStore.getUser(relationship.relationship.id))];
      applyArgumentsResult.updateUsers(items, "relationship_update");
    };
    applyArgumentsResult._handleRelationshipRemove = function _handleRelationshipRemove(relationship) {
      items = [getTransformedUser(UserStore.getUser(relationship.relationship.id))];
      applyArgumentsResult.updateUsers(items, "relationship_remove");
    };
    applyArgumentsResult._handleDMCreate = function _handleDMCreate(channel) {
      const id = channel.channel.id;
      channel = ChannelStore.getChannel(id);
      items = [];
      if (null != channel) {
        if (isPrivate(channel.type)) {
          let recipients = channel.recipients;
          if (undefined === recipients) {
            recipients = [];
          }
          const item = recipients.forEach((item) => {
            const tmp = getTransformedUser(authStore.getUser(item));
            if (null != channel) {
              if (null != tmp) {
                tmp.nicknames[tmp2] = null;
              }
            }
            items.push(tmp);
          });
        }
      }
      if (0 !== items.length) {
        const tmp6 = getTransformedUser(UserStore.getCurrentUser());
        if (null != tmp6) {
          tmp6.nicknames[id] = null;
        }
        items.push(tmp6);
        applyArgumentsResult.updateUsers(items, "dm_create");
      }
    };
    applyArgumentsResult._handleDMUpdates = function _handleDMUpdates(arg0) {
      const iter = arg0.channels[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp2 = nextResult;
        let arr = getDMUpdates(ChannelStore.getChannel(nextResult.id));
        let arr2 = arr;
        if (0 !== arr.length) {
          let tmp7 = getTransformedUser(UserStore.getCurrentUser());
          let tmp10 = setNick(tmp7, tmp2.id);
          let arr3 = arr2.push(tmp7);
          let updateUsersResult = applyArgumentsResult.updateUsers(arr2, "dm_updates");
        }
        continue;
      }
    };
    applyArgumentsResult._handleRecipientChanges = function _handleRecipientChanges(isMember) {
      if (isMember.isMember) {
        const tmp4 = getTransformedUser(tmp2);
        if (null != tmp4) {
          tmp4.nicknames[tmp] = null;
        }
        items = [tmp4];
        applyArgumentsResult.updateUsers(items, "recipient_changes");
      }
    };
    applyArgumentsResult._handleThreadListSync = function _handleThreadListSync(arg0) {
      ({ guildId: closure_0, mostRecentMessages } = arg0);
      items = undefined;
      if (null != mostRecentMessages) {
        items = [];
        let item = mostRecentMessages.forEach((message) => {
          const item = getUsersFromMessage({ message, nicknameContextId }).forEach((item) => items.push(item));
        });
        applyArgumentsResult.updateUsers(items, "thread_list_sync");
      }
    };
    applyArgumentsResult._handleLoadForumPosts = function _handleLoadForumPosts(guildId) {
      guildId = guildId.guildId;
      items = [];
      const values = Object.values(guildId.threads);
      let item = values.forEach((item) => {
        ({ first_message, most_recent_message, owner } = item);
        if (null != first_message) {
          const obj = { message: first_message, nicknameContextId: guildId };
          item = getUsersFromMessage(obj).forEach((item) => items1.push(item));
          const arr = getUsersFromMessage(obj);
        }
        if (null != most_recent_message) {
          const obj2 = { message: most_recent_message, nicknameContextId: guildId };
          const item1 = getUsersFromMessage(obj2).forEach((item) => items1.push(item));
          const arr2 = getUsersFromMessage(obj2);
        }
        if (null != owner) {
          items = [owner];
          closure_0 = guildId;
          const items1 = [];
          const item2 = items.forEach((user) => {
            const tmp = closure_2_12(user.user);
            if (null != tmp) {
              const nick = user.nick;
              if (null != tmp) {
                let tmp3 = null;
                if (null != nick) {
                  tmp3 = null;
                  if ("" !== nick) {
                    tmp3 = nick;
                  }
                }
                tmp.nicknames[tmp2] = tmp3;
              }
              items.push(tmp);
            }
          });
          const item3 = items1.forEach((item) => items1.push(item));
        }
      });
      applyArgumentsResult.updateUsers(items, "load_forum_posts");
    };
    applyArgumentsResult._handleLoadMessagesSuccess = function _handleLoadMessagesSuccess(messages) {
      messages = messages.messages;
      applyArgumentsResult.updateUsers(
        messages.flatMap((message) => closure_1_16({ message })),
        "load_messages_success",
      );
    };
    applyArgumentsResult._handleLoadPinnedMessagesSuccess = function _handleLoadPinnedMessagesSuccess(pins) {
      pins = pins.pins;
      items = [];
      let item = pins.forEach((message) => {
        const item = getUsersFromMessage({ message: message.message }).forEach((item) => items.push(item));
      });
      applyArgumentsResult.updateUsers(items, "load_pinned_messages_success");
    };
    applyArgumentsResult._handleSearchMessagesSuccess = function _handleSearchMessagesSuccess(data) {
      data = data.data;
      items = [];
      let item = data.forEach((messages) => {
        messages = messages.messages;
        let item = messages.forEach((arr) => {
          let item = arr.forEach((message) => {
            const item = closure_2_16({ message }).forEach((item) => closure_1_0.push(item));
          });
        });
      });
      applyArgumentsResult.updateUsers(items, "search_messages_success");
    };
    applyArgumentsResult._handleLoadThreadsSuccess = function _handleLoadThreadsSuccess(guildId) {
      guildId = guildId.guildId;
      ({ firstMessages, mostRecentMessages, owners } = guildId);
      items = [];
      let items1 = items;
      if (firstMessages != null) {
        let item = firstMessages.forEach((message) => {
          const item = getUsersFromMessage({ message, nicknameContextId: guildId }).forEach((item) =>
            items1.push(item),
          );
        });
      }
      if (mostRecentMessages != null) {
        const item1 = mostRecentMessages.forEach((message) => {
          const item = getUsersFromMessage({ message, nicknameContextId: guildId }).forEach((item) =>
            items1.push(item),
          );
        });
      }
      if (null != owners) {
        items1 = [];
        const item2 = owners.forEach((user) => {
          const tmp = closure_2_12(user.user);
          if (null != tmp) {
            const nick = user.nick;
            if (null != tmp) {
              let tmp3 = null;
              if (null != nick) {
                tmp3 = null;
                if ("" !== nick) {
                  tmp3 = nick;
                }
              }
              tmp.nicknames[tmp2] = tmp3;
            }
            items.push(tmp);
          }
        });
        const item3 = items1.forEach((item) => items1.push(item));
      }
      applyArgumentsResult.updateUsers(items, "load_threads_success");
    };
    applyArgumentsResult._handleMessageCreateOrUpdate = function _handleMessageCreateOrUpdate(message) {
      applyArgumentsResult.updateUsers(getUsersFromMessage({ message: message.message }), "message_create_or_update");
    };
    applyArgumentsResult._handleGuildScheduledEventUsersFetchSuccess =
      function _handleGuildScheduledEventUsersFetchSuccess(arg0) {
        ({ guildId: closure_0, guildScheduledEventUsers } = arg0);
        items = [];
        const item = guildScheduledEventUsers.forEach((member) => {
          member = member.member;
          const tmp = getTransformedUser(member.user);
          if (null != tmp) {
            if (member != null) {
              const nick = member.nick;
            }
            if (null != tmp) {
              let tmp3 = null;
              if (null != nick) {
                tmp3 = null;
                if ("" !== nick) {
                  tmp3 = nick;
                }
              }
              tmp.nicknames[closure_1_0] = tmp3;
            }
            items.push(tmp);
          }
        });
        applyArgumentsResult.updateUsers(items, "guild_scheduled_event_users_fetch_success");
      };
    return applyArgumentsResult;
  }
}
const prototype2 = UserSearchManager.prototype;
prototype2["_initialize"] = function _initialize() {
  this.rebootWebworker();
};
prototype2["_terminate"] = function _terminate() {
  const self = this;
  if (null != this._worker) {
    const _worker = self._worker;
    _worker.terminate();
    self._worker = null;
  }
};
prototype2["rebootWebworker"] = function rebootWebworker() {
  const self = this;
  if (null != this._worker) {
    const _worker = self._worker;
    _worker.terminate();
    self._worker = null;
  }
  self._worker = UserSearchWorkerManager;
};
prototype2["updateUsers"] = function updateUsers(arr, action) {
  const _worker = this._worker;
  if (null != _worker) {
    const found = arr.filter(GlobalUtils.isNotNullish);
    for (const item10007 of found) {
      let id;
      if (item10007 != null) {
        id = item10007.id;
      }
      if (null == id) {
        let obj3 = SentryUtilsDefault;
        let obj2 = { action: arg1, userFields: null };
        let obj4 = {
          userIsNull: null == item10007,
          idIsNull: true,
          usernameIsNull: null,
          isBot: null,
          isFriend: null,
          isProvisional: null,
          globalNameIsNull: null,
          usersArrayLength: null,
        };
        let username;
        if (item10007 != null) {
          username = item10007.username;
        }
        obj4.usernameIsNull = null == username;
        let isBot;
        if (item10007 != null) {
          isBot = item10007.isBot;
        }
        obj4.isBot = isBot;
        let isFriend;
        if (item10007 != null) {
          isFriend = item10007.isFriend;
        }
        obj4.isFriend = isFriend;
        let isProvisional;
        if (item10007 != null) {
          isProvisional = item10007.isProvisional;
        }
        obj4.isProvisional = isProvisional;
        let globalName;
        if (item10007 != null) {
          globalName = item10007.globalName;
        }
        let obj = { category: "debug", message: "User missing id", data: null };
        obj4.globalNameIsNull = null == globalName;
        obj4.usersArrayLength = found.length;
        obj2.userFields = obj4;
        obj.data = obj2;
        let addBreadcrumbResult = obj3.addBreadcrumb(obj);
      }
      continue;
    }
    action = { type: constants.UPDATE_USERS, payload: found };
    _worker.postMessage(action);
  }
};
prototype2["getUserSearchContext"] = function getUserSearchContext(parseUserResults) {
  let num = _limit;
  if (_limit === undefined) {
    num = 10;
  }
  this.initialize();
  const _worker = this._worker;
  if (null == _worker) {
    const _Error = Error;
    const error = new Error("SearchContextManager: No webworker initialized");
    throw error;
  } else if (typeof UserSearchContext === "function") {
    if (num === undefined) {
      num = 10;
    }
    const obj = Object.create(tmp11.prototype);
    obj.handleMessages = function handleMessages(data) {
      data = data.data;
      let tmp = null != data;
      if (tmp) {
        tmp = data.type === constants.USER_RESULTS;
      }
      if (tmp) {
        tmp = data.uuid === obj._uuid;
      }
      if (tmp) {
        if (false !== obj._currentQuery) {
          obj._callback(data.payload);
        }
        if (null != obj._currentQuery) {
          obj._currentQuery = null;
        }
        obj._setNextQuery();
      }
    };
    obj._worker = _worker;
    obj._uuid = obj(1273).v4();
    obj._callback = parseUserResults;
    obj._limit = num;
    obj._currentQuery = null;
    obj._nextQuery = null;
    obj._subscribed = false;
    const subscription = obj.subscribe();
    return obj;
  } else {
    throw new TypeError("Trying to call a non-function");
  }
};
prototype2["requestDebugState"] = function requestDebugState() {
  return Promise.resolve(null);
};
const userSearchManager = new UserSearchManager();
let result = size.fileFinishedImporting("modules/autocompleter/UserSearchManager.tsx");

export default userSearchManager;
export { UserSearchContext };
