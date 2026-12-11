// discord_app/modules/coded_links/MessageCodedLinkManager.tsx
import findCodedLinksDefault from "findCodedLinks.tsx";
import resolveUserProfileCodedLinkDefault from "../user_profile/resolveUserProfileCodedLink.tsx";
import resolveStorefrontCodedLinkDefault from "../slayer_storefront/resolveStorefrontCodedLink.tsx";
import resolveAppDirectoryProfileCodedLinkDefault from "../global_discovery_apps/resolveAppDirectoryProfileCodedLink.tsx";
import setupLoadFromMessageManagerHandlersDefault from "../messages/setupLoadFromMessageManagerHandlers.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import GuildTemplateStore from "../guild_templates/GuildTemplateStore.tsx";
import ChannelSectionStore from "../../stores/ChannelSectionStore.tsx";
import MessageStore from "../../stores/MessageStore.tsx";
import SelectedChannelStore from "../../stores/SelectedChannelStore.tsx";
import AutomaticLifecycleManager from "../../lib/AutomaticLifecycleManager.tsx";

let _terminate1 = fn;
function resolveMessageCodedLinks(content) {
  let channel_id = content;
  content = content.content;
  if (content == null) {
    content = null;
  }
  const channel_id2 = content.channel_id;
  let arr = findCodedLinksDefault(content);
  let tmp2 = null != arr;
  if (tmp2) {
    tmp2 = 0 !== arr.length;
  }
  if (tmp2) {
    let item = arr.forEach((item) => {
      ({ type, code } = item);
      if (channel_id(dependencyMap[8]).CodedLinkType.INVITE !== type) {
        if (channel_id(dependencyMap[8]).CodedLinkType.TEMPLATE === type) {
          const result = channel_id(dependencyMap[9]).queueMessageLinkFetch(
            asyncGeneratorStep(async () => {
              if (c0 === 2) {
                c0 = 3;
                throw new TypeError("Generator functions may not be called on executing generators");
              } else if (tmp3 === 3) {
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
                  c0 = 2;
                  if (0 === v1) {
                    if (arg0 === 1) {
                      c0 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c0 = 3;
                      const obj4 = { value, done: true };
                      return obj4;
                    } else if (null == guildTemplate.getGuildTemplate(code)) {
                      v1 = 1;
                      c0 = 1;
                      const obj5 = { value: v1(closure_1_2[10]).resolveGuildTemplate(code), done: false };
                      return obj5;
                    }
                  } else if (arg0 === 1) {
                    c0 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c0 = 3;
                    const obj = { value, done: true };
                    return obj;
                  }
                  c0 = 3;
                  return { value: "IconComponent", done: "IconComponent" };
                } catch (tmp10) {
                  c0 = tmp;
                  throw tmp10;
                }
              }
            }),
          );
          const tmpResult = channel_id(dependencyMap[9]);
        } else if (channel_id(dependencyMap[8]).CodedLinkType.BUILD_OVERRIDE !== type) {
          if (channel_id(dependencyMap[8]).CodedLinkType.MANUAL_BUILD_OVERRIDE !== type) {
            if (channel_id(dependencyMap[8]).CodedLinkType.EVENT !== type) {
              if (channel_id(dependencyMap[8]).CodedLinkType.CHANNEL_LINK !== type) {
                if (channel_id(dependencyMap[8]).CodedLinkType.ACTIVITY_BOOKMARK !== type) {
                  if (channel_id(dependencyMap[8]).CodedLinkType.EMBEDDED_ACTIVITY_INVITE !== type) {
                    if (channel_id(dependencyMap[8]).CodedLinkType.GUILD_PRODUCT !== type) {
                      if (channel_id(dependencyMap[8]).CodedLinkType.SERVER_SHOP !== type) {
                        if (channel_id(dependencyMap[8]).CodedLinkType.QUESTS_EMBED !== type) {
                          if (channel_id(dependencyMap[8]).CodedLinkType.APP_DIRECTORY_STOREFRONT !== type) {
                            if (channel_id(dependencyMap[8]).CodedLinkType.APP_DIRECTORY_STOREFRONT_SKU !== type) {
                              if (channel_id(dependencyMap[8]).CodedLinkType.APP_OAUTH2_LINK !== type) {
                                if (channel_id(dependencyMap[8]).CodedLinkType.COLLECTIBLES_SHOP !== type) {
                                  if (channel_id(dependencyMap[8]).CodedLinkType.EXPERIMENT !== type) {
                                    if (channel_id(dependencyMap[8]).CodedLinkType.GAME_PROFILE !== type) {
                                      if (channel_id(dependencyMap[8]).CodedLinkType.GAME_SERVER_SHARE !== type) {
                                        if (channel_id(dependencyMap[8]).CodedLinkType.CONJURE_PROJECT !== type) {
                                          if (channel_id(dependencyMap[8]).CodedLinkType.USER_WISHLIST !== type) {
                                            if (channel_id(dependencyMap[8]).CodedLinkType.USER_PROFILE === type) {
                                              resolveUserProfileCodedLinkDefault(code, channel_id);
                                            } else if (
                                              channel_id(dependencyMap[8]).CodedLinkType.GAME_ORGANIZATION_INVITE ===
                                              type
                                            ) {
                                              if (
                                                tmpResult3.getLinkedGameOrgInvitesEnabled("MessageCodedLinkManager")
                                              ) {
                                                const result1 = channel_id(dependencyMap[9]).queueMessageLinkFetch(
                                                  asyncGeneratorStep(async () => {
                                                    if (dependencyMap === 2) {
                                                      dependencyMap = 3;
                                                      throw new TypeError(
                                                        "Generator functions may not be called on executing generators",
                                                      );
                                                    } else if (tmp3 === 3) {
                                                      if (arg0 === 1) {
                                                        throw value;
                                                      } else if (arg0 === 2) {
                                                        const obj2 = { value, done: true };
                                                        return obj2;
                                                      } else {
                                                        return { value: "IconComponent", done: "IconComponent" };
                                                      }
                                                    } else {
                                                      try {
                                                        dependencyMap = 2;
                                                        if (0 === v1) {
                                                          if (arg0 === 1) {
                                                            dependencyMap = 3;
                                                            throw value;
                                                          } else if (arg0 === 2) {
                                                            dependencyMap = 3;
                                                            const obj3 = { value, done: true };
                                                            return obj3;
                                                          } else {
                                                            const useGameOrganizationInviteFetch =
                                                              tmp4(20390).useGameOrganizationInviteFetch;
                                                            items = [code];
                                                            v1 = 1;
                                                            dependencyMap = 1;
                                                            const obj4 = {
                                                              value: useGameOrganizationInviteFetch.fetchMany(items),
                                                              done: false,
                                                            };
                                                            return obj4;
                                                          }
                                                        } else if (arg0 === 1) {
                                                          dependencyMap = 3;
                                                          throw value;
                                                        } else if (arg0 === 2) {
                                                          dependencyMap = 3;
                                                          const obj = { value, done: true };
                                                          return obj;
                                                        } else {
                                                          v1(12380)(closure_128_0).catch(closure_1_9);
                                                          dependencyMap = 3;
                                                          return { value: "IconComponent", done: "IconComponent" };
                                                        }
                                                      } catch (tmp14) {
                                                        dependencyMap = tmp;
                                                        throw tmp14;
                                                      }
                                                    }
                                                  }),
                                                );
                                                const tmpResult4 = channel_id(dependencyMap[9]);
                                              }
                                              tmpResult3 = channel_id(dependencyMap[12]);
                                            } else {
                                              if (
                                                channel_id(dependencyMap[8]).CodedLinkType.SOCIAL_LAYER_STOREFRONT !==
                                                type
                                              ) {
                                                if (
                                                  channel_id(dependencyMap[8]).CodedLinkType
                                                    .SOCIAL_LAYER_STOREFRONT_APP !== type
                                                ) {
                                                  if (
                                                    channel_id(dependencyMap[8]).CodedLinkType.APP_DIRECTORY_PROFILE ===
                                                    type
                                                  ) {
                                                    resolveAppDirectoryProfileCodedLinkDefault(code);
                                                  } else {
                                                    const _Error = Error;
                                                    const _HermesInternal = HermesInternal;
                                                    throw Error("Unknown coded link type: " + type);
                                                  }
                                                }
                                              }
                                              resolveStorefrontCodedLinkDefault(type, code);
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    });
  }
  const message_snapshots = content.message_snapshots;
  if (message_snapshots != null) {
    const item1 = message_snapshots.forEach((message) => {
      channel_id = channel_id.channel_id;
      const arr = findCodedLinksDefault(message.message.content);
      let tmp = null != arr;
      if (tmp) {
        tmp = 0 !== arr.length;
      }
      if (tmp) {
        const item = arr.forEach((item) => {
          ({ type, code } = item);
          if (channel_id(dependencyMap[8]).CodedLinkType.INVITE !== type) {
            if (channel_id(dependencyMap[8]).CodedLinkType.TEMPLATE === type) {
              const result = channel_id(dependencyMap[9]).queueMessageLinkFetch(
                asyncGeneratorStep(async () => {
                  if (c0 === 2) {
                    c0 = 3;
                    throw new TypeError("Generator functions may not be called on executing generators");
                  } else if (tmp3 === 3) {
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
                      c0 = 2;
                      if (0 === v1) {
                        if (arg0 === 1) {
                          c0 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c0 = 3;
                          const obj4 = { value, done: true };
                          return obj4;
                        } else if (null == guildTemplate.getGuildTemplate(code)) {
                          v1 = 1;
                          c0 = 1;
                          const obj5 = { value: v1(closure_1_2[10]).resolveGuildTemplate(code), done: false };
                          return obj5;
                        }
                      } else if (arg0 === 1) {
                        c0 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c0 = 3;
                        const obj = { value, done: true };
                        return obj;
                      }
                      c0 = 3;
                      return { value: "IconComponent", done: "IconComponent" };
                    } catch (tmp10) {
                      c0 = tmp;
                      throw tmp10;
                    }
                  }
                }),
              );
              const tmpResult = channel_id(dependencyMap[9]);
            } else if (channel_id(dependencyMap[8]).CodedLinkType.BUILD_OVERRIDE !== type) {
              if (channel_id(dependencyMap[8]).CodedLinkType.MANUAL_BUILD_OVERRIDE !== type) {
                if (channel_id(dependencyMap[8]).CodedLinkType.EVENT !== type) {
                  if (channel_id(dependencyMap[8]).CodedLinkType.CHANNEL_LINK !== type) {
                    if (channel_id(dependencyMap[8]).CodedLinkType.ACTIVITY_BOOKMARK !== type) {
                      if (channel_id(dependencyMap[8]).CodedLinkType.EMBEDDED_ACTIVITY_INVITE !== type) {
                        if (channel_id(dependencyMap[8]).CodedLinkType.GUILD_PRODUCT !== type) {
                          if (channel_id(dependencyMap[8]).CodedLinkType.SERVER_SHOP !== type) {
                            if (channel_id(dependencyMap[8]).CodedLinkType.QUESTS_EMBED !== type) {
                              if (channel_id(dependencyMap[8]).CodedLinkType.APP_DIRECTORY_STOREFRONT !== type) {
                                if (channel_id(dependencyMap[8]).CodedLinkType.APP_DIRECTORY_STOREFRONT_SKU !== type) {
                                  if (channel_id(dependencyMap[8]).CodedLinkType.APP_OAUTH2_LINK !== type) {
                                    if (channel_id(dependencyMap[8]).CodedLinkType.COLLECTIBLES_SHOP !== type) {
                                      if (channel_id(dependencyMap[8]).CodedLinkType.EXPERIMENT !== type) {
                                        if (channel_id(dependencyMap[8]).CodedLinkType.GAME_PROFILE !== type) {
                                          if (channel_id(dependencyMap[8]).CodedLinkType.GAME_SERVER_SHARE !== type) {
                                            if (channel_id(dependencyMap[8]).CodedLinkType.CONJURE_PROJECT !== type) {
                                              if (channel_id(dependencyMap[8]).CodedLinkType.USER_WISHLIST !== type) {
                                                if (channel_id(dependencyMap[8]).CodedLinkType.USER_PROFILE === type) {
                                                  resolveUserProfileCodedLinkDefault(code, channel_id);
                                                } else if (
                                                  channel_id(dependencyMap[8]).CodedLinkType
                                                    .GAME_ORGANIZATION_INVITE === type
                                                ) {
                                                  if (
                                                    tmpResult3.getLinkedGameOrgInvitesEnabled("MessageCodedLinkManager")
                                                  ) {
                                                    const result1 = channel_id(dependencyMap[9]).queueMessageLinkFetch(
                                                      asyncGeneratorStep(async () => {
                                                        if (dependencyMap === 2) {
                                                          dependencyMap = 3;
                                                          throw new TypeError(
                                                            "Generator functions may not be called on executing generators",
                                                          );
                                                        } else if (tmp3 === 3) {
                                                          if (arg0 === 1) {
                                                            throw value;
                                                          } else if (arg0 === 2) {
                                                            const obj2 = { value, done: true };
                                                            return obj2;
                                                          } else {
                                                            return { value: "IconComponent", done: "IconComponent" };
                                                          }
                                                        } else {
                                                          try {
                                                            dependencyMap = 2;
                                                            if (0 === v1) {
                                                              if (arg0 === 1) {
                                                                dependencyMap = 3;
                                                                throw value;
                                                              } else if (arg0 === 2) {
                                                                dependencyMap = 3;
                                                                const obj3 = { value, done: true };
                                                                return obj3;
                                                              } else {
                                                                const useGameOrganizationInviteFetch =
                                                                  tmp4(20390).useGameOrganizationInviteFetch;
                                                                items = [code];
                                                                v1 = 1;
                                                                dependencyMap = 1;
                                                                const obj4 = {
                                                                  value:
                                                                    useGameOrganizationInviteFetch.fetchMany(items),
                                                                  done: false,
                                                                };
                                                                return obj4;
                                                              }
                                                            } else if (arg0 === 1) {
                                                              dependencyMap = 3;
                                                              throw value;
                                                            } else if (arg0 === 2) {
                                                              dependencyMap = 3;
                                                              const obj = { value, done: true };
                                                              return obj;
                                                            } else {
                                                              v1(12380)(closure_128_0).catch(closure_1_9);
                                                              dependencyMap = 3;
                                                              return { value: "IconComponent", done: "IconComponent" };
                                                            }
                                                          } catch (tmp14) {
                                                            dependencyMap = tmp;
                                                            throw tmp14;
                                                          }
                                                        }
                                                      }),
                                                    );
                                                    const tmpResult4 = channel_id(dependencyMap[9]);
                                                  }
                                                  tmpResult3 = channel_id(dependencyMap[12]);
                                                } else {
                                                  if (
                                                    channel_id(dependencyMap[8]).CodedLinkType
                                                      .SOCIAL_LAYER_STOREFRONT !== type
                                                  ) {
                                                    if (
                                                      channel_id(dependencyMap[8]).CodedLinkType
                                                        .SOCIAL_LAYER_STOREFRONT_APP !== type
                                                    ) {
                                                      if (
                                                        channel_id(dependencyMap[8]).CodedLinkType
                                                          .APP_DIRECTORY_PROFILE === type
                                                      ) {
                                                        resolveAppDirectoryProfileCodedLinkDefault(code);
                                                      } else {
                                                        const _Error = Error;
                                                        const _HermesInternal = HermesInternal;
                                                        throw Error("Unknown coded link type: " + type);
                                                      }
                                                    }
                                                  }
                                                  resolveStorefrontCodedLinkDefault(type, code);
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        });
      }
    });
  }
}
const NOOP = fn(1082).NOOP;
let set = new Set();
class MessageCodedLinkManager extends tmp3 {
  constructor() {
    obj = new MessageCodedLinkManager(tmp3, tmp2, tmp);
    closure_0 = obj;
    map = new Map();
    obj.inviteSubscriptions = map;
    map1 = new Map();
    obj.channelInvites = map1;
    map2 = new Map();
    obj.channelMemberships = map2;
    map3 = new Map();
    obj.channelCacheLoads = map3;
    weakMap = new WeakMap();
    obj.messageInvites = weakMap;
    obj.updateMessageInvites = function updateMessageInvites(message) {
      ({ channel_id, id } = message);
      if (null != channel_id) {
        if (null != id) {
          const channelInvites = obj.channelInvites;
          if (channelInvites.has(channel_id)) {
            const messages = MessageStore.getMessages(channel_id);
            value = messages.get(id);
            if (null == value) {
              let messageInvites = set;
            } else {
              messageInvites = obj.getMessageInvites(value);
            }
            obj.setMessageInvites(channel_id, id, messageInvites);
          }
        }
      }
    };
    obj.refreshInviteSubscriptions = function refreshInviteSubscriptions() {
      const channelId = SelectedChannelStore.getChannelId();
      let currentSidebarChannelId = null;
      if (null != channelId) {
        currentSidebarChannelId = ChannelSectionStore.getCurrentSidebarChannelId(channelId);
      }
      items = [channelId, currentSidebarChannelId];
      set = new Set(items);
      while (tmp5 !== undefined) {
        [first, obj2] = tmp6;
        let tmp10 = first;
        if (!set.has(first)) {
          let keys = obj2.keys();
          for (const item10042 of keys) {
            let setMessageInvitesResult = obj.setMessageInvites(tmp10, item10042, set);
            continue;
          }
          let channelInvites = obj.channelInvites;
          let deleteResult = channelInvites.delete(tmp10);
          let channelCacheLoads = obj.channelCacheLoads;
          let deleteResult1 = channelCacheLoads.delete(tmp10);
          let channelMemberships = obj.channelMemberships;
          let deleteResult2 = channelMemberships.delete(tmp10);
        }
        continue;
      }
      for (const item10067 of tmp4) {
        if (null != item10067) {
          let channelInvites3 = obj.channelInvites;
          if (channelInvites3.has(item10067)) {
            let channelCacheLoads2 = obj.channelCacheLoads;
            value = channelCacheLoads2.get(item10067);
            if (value !== MessageStore.getMessages(item10067).cacheLoadSequenceId) {
              let result = obj.rebuildChannelInvites(item10067);
            } else {
              let channelMemberships2 = obj.channelMemberships;
              let value2 = channelMemberships2.get(item10067);
              if (value2 !== MessageStore.getMessages(item10067).membershipVersion) {
                let channelMemberships3 = obj.channelMemberships;
                let result1 = channelMemberships3.set(item10067, MessageStore.getMessages(item10067).membershipVersion);
                let pruneChannelInvitesResult = obj.pruneChannelInvites(item10067);
              }
            }
          } else {
            let channelInvites2 = obj.channelInvites;
            let _Map = Map;
            let tmp28 = new.target;
            let tmp29 = new.target;
            let map = new Map();
            let result2 = channelInvites2.set(item10067, map);
            let result3 = obj.rebuildChannelInvites(item10067);
          }
        }
        continue;
      }
      const tmp4 = set;
      tmp5 = obj.channelInvites[Symbol.iterator]();
    };
    tmp9 = closure_1(closure_2[19])(obj, resolveMessageCodedLinks);
    result = obj.setupInviteSubscriptions();
    return obj;
  }
}
const prototype = MessageCodedLinkManager.prototype;
prototype["getMessageInvites"] = function getMessageInvites(value) {
  ({ codedLinks, messageSnapshots } = value);
  if (0 === codedLinks.length) {
    if (0 === messageSnapshots.length) {
      return set;
    }
  }
  const messageInvites = this.messageInvites;
  value = messageInvites.get(value);
  if (null != value) {
    return value;
  } else {
    function collect(codedLinks) {
      const iter = codedLinks[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp2 = nextResult;
        if (nextResult.type === _terminate1(5863).CodedLinkType.INVITE) {
          let obj = set;
          if (set == null) {
            let _Set = Set;
            let tmp5 = new.target;
            let tmp6 = new.target;
            set = new Set();
            obj = set;
          }
          let addResult = obj.add(tmp2.code);
        }
        continue;
      }
    }
    collect(codedLinks);
    for (const item10017 of messageSnapshots) {
      let collectResult1 = collect(item10017.message.codedLinks);
      continue;
    }
    let tmp6 = set;
    if (set == null) {
      tmp6 = set;
    }
    const messageInvites2 = this.messageInvites;
    const result = messageInvites2.set(value, tmp6);
    return tmp6;
  }
};
prototype["setMessageInvites"] = function setMessageInvites(channel_id, id, messageInvites) {
  const self = this;
  const channelInvites = this.channelInvites;
  value = channelInvites.get(channel_id);
  if (null != value) {
    let value4 = value.get(id);
    if (value4 == null) {
      value4 = set;
    }
    if (value4 !== messageInvites) {
      const iter2 = value4[Symbol.iterator]();
      const nextResult = iter2.next();
      while (iter2 !== undefined) {
        let tmp5 = nextResult;
        if (!messageInvites.has(nextResult)) {
          let inviteSubscriptions = self.inviteSubscriptions;
          let value5 = inviteSubscriptions.get(tmp5);
          let obj3 = value5;
          value5.count = value5.count - 1;
          if (0 === value5.count) {
            let unsubscribeResult = obj3.unsubscribe();
            let inviteSubscriptions2 = self.inviteSubscriptions;
            let deleteResult = inviteSubscriptions2.delete(tmp5);
          }
        }
        continue;
      }
      const iter = messageInvites[Symbol.iterator]();
      const nextResult1 = iter.next();
      while (iter !== undefined) {
        let tmp16 = nextResult1;
        if (!value4.has(nextResult1)) {
          let inviteSubscriptions3 = self.inviteSubscriptions;
          let value6 = inviteSubscriptions3.get(tmp16);
          let tmp19 = value6;
          if (null != value6) {
            tmp19.count = tmp19.count + 1;
          } else {
            let inviteSubscriptions4 = self.inviteSubscriptions;
            let obj = { count: 1, unsubscribe: null };
            let obj5 = _terminate1(20393);
            obj.unsubscribe = obj5.watchMessageInvite(tmp16);
            let result = inviteSubscriptions4.set(tmp16, obj);
          }
        }
        continue;
      }
      if (0 === messageInvites.size) {
        value.delete(id);
      } else {
        const result1 = value.set(id, messageInvites);
      }
    }
  }
};
prototype["rebuildChannelInvites"] = function rebuildChannelInvites(channelId) {
  const self = this;
  closure_0 = channelId;
  const channelInvites = this.channelInvites;
  if (channelInvites.has(channelId)) {
    const messages = MessageStore.getMessages(channelId);
    const channelCacheLoads = self.channelCacheLoads;
    const result = channelCacheLoads.set(channelId, messages.cacheLoadSequenceId);
    const channelMemberships = self.channelMemberships;
    const result1 = channelMemberships.set(channelId, messages.membershipVersion);
    self.pruneChannelInvites(channelId);
    const item = messages.forEach((id) => self.setMessageInvites(closure_0, id.id, self.getMessageInvites(id)));
  }
};
prototype["pruneChannelInvites"] = function pruneChannelInvites(channelId) {
  const self = this;
  const channelInvites = this.channelInvites;
  value = channelInvites.get(channelId);
  if (null != value) {
    if (0 !== value.size) {
      const messages = MessageStore.getMessages(channelId);
      const keys = value.keys();
      const iter = keys[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp7 = nextResult;
        if (!messages.has(nextResult, false)) {
          let setMessageInvitesResult = self.setMessageInvites(channelId, tmp7, set);
        }
        continue;
      }
    }
  }
};
prototype["setupInviteSubscriptions"] = function setupInviteSubscriptions() {
  let f122063 = (message) => closure_0.updateMessageInvites(message.message);
  this.actions.MESSAGE_CREATE = {
    autoSubscribe: false,
    callback: (arg0) => {
      if (typeof closure_0 === "function") {
        closure_0(arg0);
      } else if (closure_0 != null) {
        closure_0.callback(arg0);
      }
      f122063(arg0);
    },
  };
  f122063 = (message) => closure_0.updateMessageInvites(message.message);
  this.actions.MESSAGE_UPDATE = (arg0) => {
    if (typeof closure_0 === "function") {
      closure_0(arg0);
    } else if (closure_0 != null) {
      closure_0.callback(arg0);
    }
    f122063(arg0);
  };
  f122063 = (messages) => {
    messages = messages.messages;
    return messages.forEach(closure_0.updateMessageInvites);
  };
  this.actions.LOAD_MESSAGES_SUCCESS = (arg0) => {
    if (typeof closure_0 === "function") {
      closure_0(arg0);
    } else if (closure_0 != null) {
      closure_0.callback(arg0);
    }
    f122063(arg0);
  };
  const MESSAGE_CREATE = this.actions.LOAD_MESSAGES_AROUND_SUCCESS;
  f122063 = (messages) => {
    messages = messages.messages;
    return messages.forEach(closure_0.updateMessageInvites);
  };
  this.actions.LOAD_MESSAGES_AROUND_SUCCESS = (arg0) => {
    if (typeof closure_0 === "function") {
      closure_0(arg0);
    } else if (closure_0 != null) {
      closure_0.callback(arg0);
    }
    f122063(arg0);
  };
  this.actions.LOCAL_MESSAGES_LOADED = {
    autoSubscribe: false,
    callback(messages) {
      messages = messages.messages;
      return messages.forEach(closure_0.updateMessageInvites);
    },
  };
  this.actions.CACHE_LOADED = {
    autoSubscribe: false,
    callback() {
      const channelInvites = closure_0.channelInvites;
      const keys = channelInvites.keys();
      for (const item10008 of keys) {
        let result = closure_0.rebuildChannelInvites(item10008);
        continue;
      }
    },
  };
  this.actions.LOAD_MESSAGES_SUCCESS_CACHED = {
    autoSubscribe: false,
    callback(channelId) {
      return closure_0.rebuildChannelInvites(channelId.channelId);
    },
  };
  this.actions.BACKGROUND_SYNC_CHANNEL_MESSAGES = {
    autoSubscribe: false,
    callback(arg0) {
      const channelInvites = closure_0.channelInvites;
      const keys = channelInvites.keys();
      const iter = keys[Symbol.iterator]();
      while (iter !== undefined) {
        let tmp3 = tmp[iter.next()];
        let tmp4 = tmp3;
        if (tmp3 != null) {
          let new_messages = tmp3.new_messages;
          if (new_messages != null) {
            let item = new_messages.forEach(closure_0.updateMessageInvites);
          }
        }
        if (tmp4 != null) {
          let modified_messages = tmp4.modified_messages;
          if (modified_messages != null) {
            let item1 = modified_messages.forEach(closure_0.updateMessageInvites);
          }
        }
        continue;
      }
    },
  };
  const stores = this.stores;
  let result = stores.set(MessageStore, this.refreshInviteSubscriptions);
  const stores2 = this.stores;
  const result1 = stores2.set(SelectedChannelStore, this.refreshInviteSubscriptions);
  const stores3 = this.stores;
  const result2 = stores3.set(ChannelSectionStore, this.refreshInviteSubscriptions);
};
function _terminate() {
  const self = this;
  const inviteSubscriptions = this.inviteSubscriptions;
  const values = inviteSubscriptions.values();
  for (const item10008 of values) {
    let unsubscribeResult = item10008.unsubscribe();
    continue;
  }
  const inviteSubscriptions2 = self.inviteSubscriptions;
  inviteSubscriptions2.clear();
  const channelInvites = self.channelInvites;
  channelInvites.clear();
  const channelCacheLoads = self.channelCacheLoads;
  channelCacheLoads.clear();
  const channelMemberships = self.channelMemberships;
  channelMemberships.clear();
  const weakMap = new WeakMap();
  self.messageInvites = weakMap;
}
prototype["_terminate"] = _terminate;
_terminate1 = new _terminate();
_terminate1.inviteSubscriptions = new Map();
let map = new Map();
_terminate1.channelInvites = new Map();
let map1 = new Map();
_terminate1.channelMemberships = new Map();
let map2 = new Map();
_terminate1.channelCacheLoads = new Map();
let weakMap = new WeakMap();
_terminate1.messageInvites = weakMap;
_terminate1.updateMessageInvites = function updateMessageInvites(message) {
  ({ channel_id, id } = message);
  if (null != channel_id) {
    if (null != id) {
      const channelInvites = obj.channelInvites;
      if (channelInvites.has(channel_id)) {
        const messages = MessageStore.getMessages(channel_id);
        value = messages.get(id);
        if (null == value) {
          let messageInvites = set;
        } else {
          messageInvites = obj.getMessageInvites(value);
        }
        obj.setMessageInvites(channel_id, id, messageInvites);
      }
    }
  }
};
_terminate1.refreshInviteSubscriptions = function refreshInviteSubscriptions() {
  const channelId = SelectedChannelStore.getChannelId();
  let currentSidebarChannelId = null;
  if (null != channelId) {
    currentSidebarChannelId = ChannelSectionStore.getCurrentSidebarChannelId(channelId);
  }
  items = [channelId, currentSidebarChannelId];
  set = new Set(items);
  while (tmp5 !== undefined) {
    [first, obj2] = tmp6;
    let tmp10 = first;
    if (!set.has(first)) {
      let keys = obj2.keys();
      for (const item10042 of keys) {
        let setMessageInvitesResult = obj.setMessageInvites(tmp10, item10042, set);
        continue;
      }
      let channelInvites = obj.channelInvites;
      let deleteResult = channelInvites.delete(tmp10);
      let channelCacheLoads = obj.channelCacheLoads;
      let deleteResult1 = channelCacheLoads.delete(tmp10);
      let channelMemberships = obj.channelMemberships;
      let deleteResult2 = channelMemberships.delete(tmp10);
    }
    continue;
  }
  for (const item10067 of tmp4) {
    if (null != item10067) {
      let channelInvites3 = obj.channelInvites;
      if (channelInvites3.has(item10067)) {
        let channelCacheLoads2 = obj.channelCacheLoads;
        value = channelCacheLoads2.get(item10067);
        if (value !== MessageStore.getMessages(item10067).cacheLoadSequenceId) {
          let result = obj.rebuildChannelInvites(item10067);
        } else {
          let channelMemberships2 = obj.channelMemberships;
          let value2 = channelMemberships2.get(item10067);
          if (value2 !== MessageStore.getMessages(item10067).membershipVersion) {
            let channelMemberships3 = obj.channelMemberships;
            let result1 = channelMemberships3.set(item10067, MessageStore.getMessages(item10067).membershipVersion);
            let pruneChannelInvitesResult = obj.pruneChannelInvites(item10067);
          }
        }
      } else {
        let channelInvites2 = obj.channelInvites;
        let _Map = Map;
        let tmp28 = new.target;
        let tmp29 = new.target;
        let map = new Map();
        let result2 = channelInvites2.set(item10067, map);
        let result3 = obj.rebuildChannelInvites(item10067);
      }
    }
    continue;
  }
  const tmp4 = set;
  tmp5 = obj.channelInvites[Symbol.iterator]();
};
setupLoadFromMessageManagerHandlersDefault(_terminate1, resolveMessageCodedLinks);
let result = _terminate1.setupInviteSubscriptions();
const size = fn(2);
let result1 = size.fileFinishedImporting("modules/coded_links/MessageCodedLinkManager.tsx");

export default _terminate1;
export { MessageCodedLinkManager };
