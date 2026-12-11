// === Module 10794: FavoritesActionCreators ===

// Module 10794 (FavoritesActionCreators)
import SnowflakeUtilsDefault from "SnowflakeUtils" /* 11 */;
import applyDefault from "apply" /* 12 */;
import DurationsDefault from "Durations" /* 1088 */;
import router_utils from "router_utils" /* 1099 */;
import util from "util" /* 1113 */;
import preloaded_user_settings from "preloaded_user_settings" /* 1197 */;
import wrappers from "wrappers" /* 1228 */;
import UserSettingsProtoActionCreators from "UserSettingsProtoActionCreators" /* 5071 */;
import dismissible_content from "dismissible_content" /* 5074 */;
import FavoritesUtils from "FavoritesUtils" /* 5116 */;
import AlertActionCreatorsDefault from "AlertActionCreators" /* 5669 */;
import FavoritesHooks from "FavoritesHooks" /* 10795 */;
import openFavoritesGuildLimitUpsellDefault from "openFavoritesGuildLimitUpsell" /* 10797 */;
import FavoritesGuildAnalytics from "FavoritesGuildAnalytics" /* 10807 */;
import DismissibleContentFrameworkActionCreators from "DismissibleContentFrameworkActionCreators" /* 10811 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import GuildStore from "GuildStore" /* 5113 */;
import PermissionStore from "PermissionStore" /* 5174 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5145 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5274 */;
import FavoriteStore from "FavoriteStore" /* 5094 */;

const require = globalThis.__r;

require = fn;
function getNextPositionFromChannels(arg0) {
  let num = 0;
  let num2 = 0;
  const keys = Object.keys();
  if (keys !== undefined) {
    num2 = num;
    while (keys[tmp] !== undefined) {
      let tmp7 = arg0[tmp4];
      let tmp5 = null != tmp7 && null != tmp7.position;
      if (!tmp5) {
        continue;
      } else {
        let _Math = Math;
        num = Math.max(tmp3, tmp7.position);
        continue;
      }
      continue;
    }
  }
  return num2 + 1;
}
function deselectRemovedFavoriteChannels(has) {
  const guildId = SelectedGuildStore.getGuildId();
  const channelId = SelectedChannelStore.getChannelId();
  let isFavoritesGuildIdResult = FavoritesUtils.isFavoritesGuildId(guildId);
  if (isFavoritesGuildIdResult) {
    isFavoritesGuildIdResult = null != channelId;
  }
  if (isFavoritesGuildIdResult) {
    isFavoritesGuildIdResult = has.has(channelId);
  }
  if (isFavoritesGuildIdResult) {
    router_utils.transitionTo(experimental_accessibilityOrder.CHANNEL(guildId));
    const tmp3Result = router_utils;
  }
}
function cleanFavoriteChannels(favoriteChannels) {
  for (const key10005 in arg0) {
    let tmp12 = arg0[key10005];
    if (null != tmp12) {
      if (tmp12.type === preloaded_user_settings.FavoriteChannelType.CATEGORY) {
        continue;
      } else {
        let channel = ChannelStore.getChannel(key10005);
        if (null != channel) {
          if (null == tmp12.channelType) {
            let UInt32Value = wrappers.UInt32Value;
            let obj = { value: channel.type };
            tmp12.channelType = UInt32Value.create(obj);
          }
          let isPrivateResult = channel.isPrivate();
          if (!isPrivateResult) {
            isPrivateResult = PermissionStore.can(Permissions.VIEW_CHANNEL, channel);
          }
          if (isPrivateResult) {
            continue;
          } else {
            delete tmp[tmp2];
            continue;
          }
          continue;
        } else {
          let iter = tmp12.channelType;
          value = undefined;
          if (iter != null) {
            value = iter.value;
          }
          if (null == value) {
            delete tmp[tmp2];
            continue;
          }
          continue;
        }
        continue;
      }
      continue;
    } else {
      delete tmp[tmp2];
      continue;
    }
    continue;
  }
}
function cleanupChannelParentId(favoriteChannels, id) {
  if (null != favoriteChannels[id]) {
    if (tmp.parentId !== parentId) {
      let tmp3 = null;
      if (null != tmp.parentId) {
        tmp3 = favoriteChannels[tmp.parentId];
      }
      let tmp4 = null != tmp3;
      if (tmp4) {
        tmp4 = tmp3.type === preloaded_user_settings.FavoriteChannelType.CATEGORY;
      }
      if (!tmp4) {
        tmp.parentId = tmp2;
      }
    }
  }
}
function countFavoritesAgainstLimit(arg0) {
  return applyDefault.filter(arg0, (type) => type.type !== closure_1_0(dependencyMap[15]).FavoriteChannelType.CATEGORY).length;
}
function getReachedLimit(favoriteChannels, arg1) {
  cleanFavoriteChannels(favoriteChannels);
  if (obj.size(favoriteChannels) >= nativeID) {
    const obj2 = { limit: tmp4, canUpsell: false };
    return obj2;
  } else {
    const favoritesLimits = FavoritesHooks.getFavoritesLimits();
    ({ favoriteLimit, canUpsellFavoriteLimit } = favoritesLimits);
    let tmp5 = null;
    if (arg1 !== preloaded_user_settings.FavoriteChannelType.CATEGORY) {
      tmp5 = null;
      if (tmp2Result.filter(favoriteChannels, (type) => type.type !== closure_1_0(dependencyMap[15]).FavoriteChannelType.CATEGORY).length >= favoriteLimit) {
        const obj3 = { limit: favoriteLimit, canUpsell: canUpsellFavoriteLimit };
        tmp5 = obj3;
      }
      tmp2Result = applyDefault;
    }
    return tmp5;
  }
  obj = applyDefault;
}
function showLimitReachedAlert(limit) {
  limit = limit.limit;
  if (limit.canUpsell) {
    openFavoritesGuildLimitUpsellDefault(limit);
  } else {
    const obj = { title: null, body: null };
    const intl = util.intl;
    obj.title = intl.string(util.t["+XYXtZ"]);
    const intl2 = util.intl;
    const obj2 = { count: limit };
    obj.body = intl2.formatToPlainString(util.t.JaIyFi, obj2);
    AlertActionCreatorsDefault.show(obj);
    const tmpResult = AlertActionCreatorsDefault;
  }
}
function onSaveFailed(status) {
  status = undefined;
  if (status != null) {
    status = status.status;
  }
  if (403 === status) {
    const PreloadedUserSettingsActionCreators = UserSettingsProtoActionCreators.PreloadedUserSettingsActionCreators;
    const ifNecessary = PreloadedUserSettingsActionCreators.loadIfNecessary(true);
    ifNecessary.catch(nativeID2);
    const obj2 = { title: null, body: null };
    const intl = util.intl;
    obj2.title = intl.string(util.t.iufib1);
    const intl2 = util.intl;
    obj2.body = intl2.string(util.t.eAn6z2);
    AlertActionCreatorsDefault.show(obj2);
  }
}
function updateFavoritesProto(arg0) {
  ({ update, batched } = arg0);
  if (batched === undefined) {
    batched = false;
  }
  const PreloadedUserSettingsActionCreators = UserSettingsProtoActionCreators.PreloadedUserSettingsActionCreators;
  const UserSettingsDelay = UserSettingsProtoActionCreators.UserSettingsDelay;
  return PreloadedUserSettingsActionCreators.updateAsync("favorites", update, batched ? UserSettingsDelay.FREQUENT_USER_ACTION : UserSettingsDelay.INFREQUENT_USER_ACTION, onSaveFailed);
}
function createFavoriteCategory(favoriteChannels, nickname) {
  let fromTimestampResult = arg2;
  if (arg2 === undefined) {
    const _Date = Date;
    fromTimestampResult = SnowflakeUtilsDefault.fromTimestamp(Date.now());
  }
  const FavoriteChannel = preloaded_user_settings.FavoriteChannel;
  const obj2 = { nickname, type: preloaded_user_settings.FavoriteChannelType.CATEGORY, position: null, parentId: null };
  let num = 0;
  let num2 = 0;
  const keys = Object.keys();
  if (keys !== undefined) {
    num2 = num;
    while (keys[tmp] !== undefined) {
      let tmp11 = favoriteChannels[tmp8];
      let tmp9 = null != tmp11 && null != tmp11.position;
      if (!tmp9) {
        continue;
      } else {
        let _Math = Math;
        num = Math.max(tmp7, tmp11.position);
        continue;
      }
      continue;
    }
  }
  obj2.position = num2 + 1;
  obj2.parentId = parentId;
  favoriteChannels[fromTimestampResult] = FavoriteChannel.create(obj2);
  return fromTimestampResult;
}
function findCategoryIdByName(obj, str) {
  const trimmed = str.trim();
  for (const key10009 in arg0) {
    let tmp4 = arg0[key10009];
    if (tmp4.type !== preloaded_user_settings.FavoriteChannelType.CATEGORY) {
      continue;
    } else {
      str = tmp4.nickname;
      let str2 = str.trim();
      if (str2.toLowerCase() !== tmp2) {
        continue;
      } else {
        return key10009;
      }
    }
    continue;
  }
}
function addFavoriteChannelsToParent() {
  const self = this;
  const apply = closure_36.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_36 = async function _addFavoriteChannelsToParent(arg0) {
  const dependencyMap2 = tmp2;
  closure_132_0 = closure_0;
  closure_132_1 = closure_1;
  closure_132_2 = dependencyMap;
  let obj4 = closure_3;
  if (closure_3 === undefined) {
    obj4 = {};
  }
  let flag = obj4.silent;
  if (flag === undefined) {
    flag = false;
  }
  closure_132_3 = flag;
  await "format";
  if (1 === tmp5) {
    if (arg0 === 1) {
      c7 = 3;
      throw value;
    } else if (arg0 === 2) {
      c7 = 3;
      return { value, done: true };
    } else {
      closure_132_4 = closure_132_0.filter((item) => !closure_1_12.isFavorite(item));
      if (0 !== closure_132_4.length) {
        closure_132_5 = !closure_133_12.favoriteGuildEnabled;
        c6 = 2;
        c7 = 1;
        return {
          value: closure_133_32({
                  update(favoriteChannels) {
                          let flag = false;
                          parentId = null;
                          if ("parentId" in closure_1_1) {
                            parentId = tmp.parentId;
                          }
                          if (parentId == null) {
                            parentId = closure_2_19;
                          }
                          let tmp4 = parentId;
                          const iter = dependencyMap2[Symbol.iterator]();
                          const nextResult = iter.next();
                          while (iter !== undefined) {
                            let tmp7 = nextResult;
                            let tmp11 = closure_2_29(favoriteChannels.favoriteChannels, closure_0(1197).FavoriteChannelType.REFERENCE_ORIGINAL);
                            if (null != tmp11) {
                              if (!closure_1_3) {
                                let tmp56 = closure_2_30(tmp11);
                              }
                              if (flag) {
                                iter.return();
                                break;
                              } else {
                                iter.return();
                                return false;
                              }
                            } else {
                              if ("categoryName" in closure_1_1) {
                                if (!flag) {
                                  let tmp16 = closure_2_34(favoriteChannels.favoriteChannels, closure_1_1.categoryName);
                                  if (tmp16 == null) {
                                    tmp16 = closure_2_33(favoriteChannels.favoriteChannels, closure_1_1.categoryName);
                                  }
                                  tmp4 = tmp16;
                                  let tmp8Result = closure_2_29(favoriteChannels.favoriteChannels, closure_0(1197).FavoriteChannelType.REFERENCE_ORIGINAL);
                                  if (null != tmp8Result) {
                                    if (!closure_1_3) {
                                      let tmp26 = closure_2_30(tmp22);
                                    }
                                    iter.return();
                                    return false;
                                  }
                                }
                              }
                              channel = channel.getChannel(tmp7);
                              let tmp31 = channel;
                              let FavoriteChannel = closure_0(1197).FavoriteChannel;
                              let obj = { nickname: "", type: closure_0(1197).FavoriteChannelType.REFERENCE_ORIGINAL, channelType: null, position: null, parentId: null };
                              let obj6;
                              if (null != channel) {
                                let UInt32Value = closure_0(1228).UInt32Value;
                                let obj2 = { value: null };
                                obj2.value = tmp31.type;
                                obj6 = UInt32Value.create(obj2);
                              }
                              obj.channelType = obj6;
                              obj.position = closure_2_24(favoriteChannels.favoriteChannels);
                              obj.parentId = tmp4;
                              favoriteChannels.favoriteChannels[tmp7] = FavoriteChannel.create(obj);
                              let tmp43 = closure_2_26(favoriteChannels.favoriteChannels);
                              let tmp46 = closure_2_27(favoriteChannels.favoriteChannels, tmp7);
                              flag = true;
                              let obj3 = closure_0(10807);
                              let type;
                              if (tmp31 != null) {
                                type = tmp31.type;
                              }
                              if (type == null) {
                                type = null;
                              }
                              let result = obj3.trackFavoritesGuildAddToFavorites(dependencyMap, type, closure_2_28(favoriteChannels.favoriteChannels));
                              continue;
                            }
                            if (flag) {
                              flag = closure_1_5;
                            }
                            if (flag) {
                              flag = !closure_1_3;
                            }
                            if (flag) {
                              let BoolValue = closure_0(1228).BoolValue;
                              favoriteChannels.guildVisible = BoolValue.create({ value: true });
                              let obj4 = closure_0(10807);
                              let str = "auto";
                              let result1 = obj4.trackFavoritesGuildVisibilitySettingToggled("auto", true);
                            }
                          }
                        }
                }),
          done: false
        };
      } else {
        c7 = 3;
      }
    }
  } else if (arg0 === 1) {
    c7 = 3;
    throw value;
  } else if (arg0 !== 2) {
    let someResult = !closure_132_3;
    if (!closure_132_3) {
      someResult = closure_132_4.some((item) => closure_1_12.isFavorite(item));
    }
    if (someResult) {
      closure_133_1(closure_133_2[25])();
    }
  }
  return value;
};
let closure_37 = async function _addFavoriteChannels(arg0) {
  if (c5 === 2) {
    c5 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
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
      c5 = 2;
      if (0 === c4) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_3 = tmp5;
          closure_2 = tmp2;
          closure_130_0 = undefined;
          closure_130_1 = undefined;
          closure_130_2 = undefined;
          ({ channelIds: closure_130_0, parentId: closure_130_1, source: closure_130_2 } = closure_0);
          c4 = 1;
          c5 = 1;
          return { value: "format", done: null };
        }
      } else if (1 === tmp5) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          parentId = closure_130_1;
          if (closure_130_1 == null) {
            parentId = null;
          }
          const obj5 = { parentId };
          c4 = 2;
          c5 = 1;
          const obj6 = { value: closure_131_35(closure_130_0, obj5, closure_130_2), done: false };
          return obj6;
        }
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        c5 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp16) {
      c5 = tmp;
      throw tmp16;
    }
  }
};
function removeFavoriteChannel(id, arg1) {
  _require = id;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.trackAnalytics;
  if (flag === undefined) {
    flag = true;
  }
  const favorite = FavoriteStore.getFavorite(id);
  if (null != favorite) {
    const _Set = Set;
    items = [id];
    set = new Set(items);
    const guildId = SelectedGuildStore.getGuildId();
    const channelId = SelectedChannelStore.getChannelId();
    let hasItem = require("FavoritesUtils").isFavoritesGuildId(guildId) && null != channelId;
    if (hasItem) {
      hasItem = set.has(channelId);
    }
    if (hasItem) {
      tmp20(tmp21[14]).transitionTo(closure_22.CHANNEL(guildId));
      const tmp20Result = tmp20(tmp21[14]);
    }
    const obj2 = {
      update(favoriteChannels) {
          delete tmp2[tmp];
          if (favorite.type === preloaded_user_settings.FavoriteChannelType.CATEGORY) {
            for (const key10014 in arg0.favoriteChannels) {
              if (arg0.favoriteChannels[key10014].parentId !== closure_0) {
                continue;
              } else {
                arg0.favoriteChannels[key10014].parentId = parentId;
                continue;
              }
              continue;
            }
          }
          cleanFavoriteChannels(favoriteChannels.favoriteChannels);
          if (flag) {
            let tmp9 = null;
            if (favorite.type !== preloaded_user_settings.FavoriteChannelType.CATEGORY) {
              const channel = ChannelStore.getChannel(closure_0);
              let type;
              if (channel != null) {
                type = channel.type;
              }
              if (type == null) {
                type = null;
              }
              tmp9 = type;
            }
            const obj = FavoritesGuildAnalytics;
            const result = obj.trackFavoritesGuildRemoveFromFavorites(tmp9, applyDefault.filter(favoriteChannels.favoriteChannels, (type) => type.type !== closure_1_0(dependencyMap[15]).FavoriteChannelType.CATEGORY).length);
          }
        }
    };
    ({ update, batched } = obj2);
    if (batched === undefined) {
      batched = false;
    }
    const PreloadedUserSettingsActionCreators = tmp20(tmp21[22]).PreloadedUserSettingsActionCreators;
    const UserSettingsDelay = tmp20(tmp21[22]).UserSettingsDelay;
    const tmp6 = batched ? UserSettingsDelay.FREQUENT_USER_ACTION : UserSettingsDelay.INFREQUENT_USER_ACTION;
    PreloadedUserSettingsActionCreators.updateAsync("favorites", update, tmp6, onSaveFailed);
    const obj5 = require("FavoritesUtils");
  }
}
function removeInactiveFavoriteThreads() {
  const self = this;
  const apply = closure_40.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_40 = async function _removeInactiveFavoriteThreads(arg0) {
  if (c2 === 2) {
    c2 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      let obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c2 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_0 = closure_1;
          let _Set = Set;
          const obj4 = {
            update(favoriteChannels) {
                      const favoritesCleanupCandidates = favoriteChannels(10809).getFavoritesCleanupCandidates(favoriteChannels);
                      const found = favoritesCleanupCandidates.filter((id) => {
                        let hasItem = set.has(id.id);
                        if (hasItem) {
                          hasItem = null != favoriteChannels.favoriteChannels[id.id];
                        }
                        return hasItem;
                      });
                      if (0 === found.length) {
                        return false;
                      } else {
                        const _Set = Set;
                        set = new Set(found.map((id) => id.id));
                        closure_1_25(set);
                        for (const item10015 of found) {
                          favoriteChannels = arg0.favoriteChannels;
                          let id = item10015.id;
                          delete tmp2[tmp];
                          let obj2 = favoriteChannels(10807);
                          let result = obj2.trackFavoritesGuildRemoveFromFavorites(item10015.type, closure_1_28(arg0.favoriteChannels));
                          continue;
                        }
                      }
                      const obj = favoriteChannels(10809);
                    }
          };
          c3 = 1;
          c2 = 1;
          const obj5 = { value: updateFavoritesProto(obj4), done: false };
          return obj5;
        }
      } else if (arg0 === 1) {
        c2 = 3;
        throw value;
      } else if (arg0 === 2) {
        c2 = 3;
        let obj = { value, done: true };
        return obj;
      } else {
        c2 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp13) {
      c2 = tmp;
      throw tmp13;
    }
  }
};
function isPruneInactiveThreadsEnabled() {
  return FavoriteStore.pruneInactiveThreads;
}
let closure_44 = async function _pruneInactiveFavoriteThreads() {
  if (c3 === 2) {
    c3 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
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
      c3 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          closure_1 = tmp5;
          closure_0 = tmp2;
          closure_128_0 = undefined;
          closure_128_1 = undefined;
          let channelId;
          closure_128_3 = undefined;
          if (isPruneInactiveThreadsEnabled()) {
            const pruneInactiveThreadsScope = FavoriteStore.pruneInactiveThreadsScope;
            closure_128_0 = pruneInactiveThreadsScope;
            let autoAddedThreadsCategoryIds = null;
            if (pruneInactiveThreadsScope === collapsedCategories) {
              autoAddedThreadsCategoryIds = require("FavoritesCleanup").getAutoAddedThreadsCategoryIds();
              const obj3 = require("FavoritesCleanup");
            }
            let length;
            if (autoAddedThreadsCategoryIds != null) {
              length = autoAddedThreadsCategoryIds.length;
            }
            if (0 !== length) {
              const obj7 = { days: FavoriteStore.pruneInactiveThreadsDays, categoryIds: autoAddedThreadsCategoryIds };
              closure_128_1 = obj7;
              id = id.getId();
              if (id === id) {
                const _Date2 = Date;
                const diff = Date.now() - closure_42;
                if (diff < DurationsDefault.Millis.DAY) {
                  channelId = closure_129_10.getChannelId();
                  const favoritesCleanupCandidates = closure_129_0(closure_129_2[26]).getFavoritesCleanupCandidates(closure_128_1);
                  const mapped = favoritesCleanupCandidates.map((id) => id.id);
                  closure_128_3 = mapped.filter((item) => item !== closure_1_2);
                  if (0 !== closure_128_3.length) {
                    c2 = 2;
                    c3 = 1;
                    const obj8 = { value: closure_129_39(closure_128_3, closure_128_1), done: false };
                    return obj8;
                  }
                  const obj4 = closure_129_0(closure_129_2[26]);
                }
              }
              const _Date = Date;
              closure_42 = Date.now();
              c2 = 1;
              c3 = 1;
              const obj9 = { value: require("FavoritesCleanup").loadFavoriteThreadsForCleanup(autoAddedThreadsCategoryIds), done: false };
              return obj9;
            }
          }
          c3 = 3;
        }
      } else if (1 === tmp5) {
        if (arg0 === 1) {
          c3 = 3;
          throw value;
        }
      } else if (arg0 === 1) {
        c3 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 3;
        const obj = { value, done: true };
        return obj;
      }
      c3 = 3;
      const obj10 = { value, done: true };
      return obj10;
    } catch (tmp34) {
      c3 = tmp;
      throw tmp34;
    }
  }
};
let closure_45 = async function _addFavoriteCategory(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp5 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      let obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          let obj4 = { value, done: true };
          return obj4;
        } else {
          dependencyMap = tmp2;
          closure_1 = tmp3;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          if (obj8.isFavoritesGuildCategoryNameValid(_require)) {
            closure_129_0 = _require.trim();
            const _Date = Date;
            closure_129_1 = SnowflakeUtilsDefault.fromTimestamp(Date.now());
            let obj5 = {
              update(favoriteChannels) {
                          favoriteChannels = favoriteChannels.favoriteChannels;
                          closure_2_26(favoriteChannels);
                          if (obj.size(favoriteChannels) >= closure_2_20) {
                            const obj2 = { limit: tmp5, canUpsell: false };
                            let tmp6 = obj2;
                          } else {
                            const favoritesLimits = closure_0(10795).getFavoritesLimits();
                            ({ favoriteLimit, canUpsellFavoriteLimit } = favoritesLimits);
                            tmp6 = null;
                            if (closure_0(1197).FavoriteChannelType.CATEGORY !== closure_0(1197).FavoriteChannelType.CATEGORY) {
                              tmp6 = null;
                              if (tmp4Result.filter(favoriteChannels, (type) => type.type !== closure_1_0(dependencyMap[15]).FavoriteChannelType.CATEGORY).length >= favoriteLimit) {
                                const obj3 = { limit: favoriteLimit, canUpsell: canUpsellFavoriteLimit };
                                tmp6 = obj3;
                              }
                              tmp4Result = closure_1(12);
                            }
                            const tmpResult = closure_0(10795);
                          }
                          if (null != tmp6) {
                            const limit = tmp6.limit;
                            if (tmp6.canUpsell) {
                              closure_1(10797)(limit);
                            } else {
                              const obj4 = { title: null, body: null };
                              const intl = closure_0(1113).intl;
                              obj4.title = intl.string(closure_0(1113).t["+XYXtZ"]);
                              const intl2 = closure_0(1113).intl;
                              const obj5 = { count: limit };
                              obj4.body = intl2.formatToPlainString(closure_0(1113).t.JaIyFi, obj5);
                              closure_1(5669).show(obj4);
                              const tmp4Result2 = closure_1(5669);
                            }
                            return false;
                          } else {
                            closure_2_33(favoriteChannels.favoriteChannels, closure_1_0, closure_1_1);
                          }
                          obj = closure_1(12);
                        }
            };
            c3 = 1;
            c4 = 1;
            const obj6 = { value: updateFavoritesProto(obj5), done: false };
            return obj6;
          } else {
            c4 = 3;
            return { value: null, done: true };
          }
          obj8 = require("FavoritesUtils");
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } else {
        let tmp11 = null;
        if (null != closure_130_12.getFavorite(closure_129_1)) {
          tmp11 = closure_129_1;
        }
        c4 = 3;
        let obj = { value: tmp11, done: true };
        return obj;
      }
    } catch (tmp16) {
      c4 = tmp;
      throw tmp16;
    }
  }
};
let closure_46 = async function _addFavoriteChannelsToCategory(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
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
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_2 = tmp5;
          closure_1 = tmp2;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          closure_129_2 = undefined;
          ({ channelIds: closure_129_0, categoryName: closure_129_1, source: closure_129_2 } = closure_0);
          c3 = 1;
          c4 = 1;
          return { value: "format", done: null };
        }
      } else if (1 === tmp5) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          const obj5 = { categoryName: closure_129_1 };
          c3 = 2;
          c4 = 1;
          const obj6 = { value: closure_130_35(closure_129_0, obj5, closure_129_2), done: false };
          return obj6;
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        c4 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp13) {
      c4 = tmp;
      throw tmp13;
    }
  }
};
let closure_47 = async function _autoAddJoinedThreadToFavorites(arg0) {
  if (c2 === 2) {
    c2 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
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
      c2 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          autoAddThreadsMode = autoAddThreadsMode.autoAddThreadsMode;
          if (autoAddThreadsMode !== state) {
            if (!obj7.isFavorite(closure_0)) {
              channel = channel.getChannel(closure_0);
              if (null != channel) {
                if (channel.isThread()) {
                  let tmp10 = null;
                  if (autoAddThreadsMode === colors) {
                    tmp10 = (function getPerGuildCategoryName(guild_id) {
                      let tmp = null;
                      if (null != guild_id) {
                        guild = guild.getGuild(guild_id);
                        let name;
                        if (guild != null) {
                          name = guild.name;
                        }
                        tmp = name;
                      }
                      let trimmed = null;
                      if (null != tmp) {
                        trimmed = null;
                        if (obj.isFavoritesGuildCategoryNameValid(tmp)) {
                          trimmed = tmp.trim();
                        }
                        obj = closure_1_0(closure_1_2[13]);
                      }
                      return trimmed;
                    })(channel.guild_id);
                  }
                  let categoryName = tmp10;
                  if (tmp10 == null) {
                    categoryName = closure_2_16;
                  }
                  items = [closure_0];
                  const obj4 = { categoryName };
                  c3 = 1;
                  c2 = 1;
                  const obj5 = { value: addFavoriteChannelsToParent(items, obj4, "auto_thread_join", { silent: true }), done: false };
                  return obj5;
                }
              }
            }
          }
          obj7 = autoAddThreadsMode;
        }
      } else if (arg0 === 1) {
        c2 = 3;
        throw value;
      } else if (arg0 === 2) {
        c2 = 3;
        let obj = { value, done: true };
        return obj;
      }
      c2 = 3;
      return { value: "IconComponent", done: "IconComponent" };
    } catch (tmp16) {
      c2 = tmp;
      throw tmp16;
    }
  }
};
const resetFatigueCooldown = fn(5082).resetFatigueCooldown;
const THREAD_CHANNEL_TYPES = fn(5095).THREAD_CHANNEL_TYPES;
const FavoritesConstants = fn(5104);
({ FAVORITES_AUTO_ADD_THREADS_NEVER: map1, FAVORITES_AUTO_ADD_THREADS_OWN_CATEGORY: closure_14, FAVORITES_AUTO_ADD_THREADS_PER_GUILD: closure_15, FAVORITES_AUTO_ADDED_THREADS_CATEGORY_NAME: closure_16, FAVORITES_PRUNE_SCOPE_ALL: closure_17, FAVORITES_PRUNE_SCOPE_AUTO_ADDED: closure_18, FAVORITES_UNCATEGORIZED_PARENT_ID: closure_19, MAX_FAVORITE_CHANNELS: closure_20 } = FavoritesConstants);
const Constants = fn(1071);
({ NOOP: closure_21, Routes: closure_22 } = Constants);
const Permissions = fn(1082).Permissions;
let c42 = 0;
let c43 = null;
const size = fn(2);
let result = size.fileFinishedImporting("modules/favorites/FavoritesActionCreators.tsx");

export function addFavoriteChannels() {
  const self = this;
  const apply = closure_37.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export { removeFavoriteChannel };
export function setFavoriteChannelNickname(categoryId, trimmed) {
  closure_0 = categoryId;
  closure_1 = trimmed;
  if (FavoriteStore.isFavorite(categoryId)) {
    const obj = {
      update(arg0) {
          let str = closure_1;
          if (closure_1 == null) {
            str = "";
          }
          arg0.favoriteChannels[closure_0].nickname = str;
        }
    };
    ({ update, batched } = obj);
    if (batched === undefined) {
      batched = false;
    }
    const PreloadedUserSettingsActionCreators = UserSettingsProtoActionCreators.PreloadedUserSettingsActionCreators;
    const UserSettingsDelay = UserSettingsProtoActionCreators.UserSettingsDelay;
    const tmp3 = batched ? UserSettingsDelay.FREQUENT_USER_ACTION : UserSettingsDelay.INFREQUENT_USER_ACTION;
    PreloadedUserSettingsActionCreators.updateAsync("favorites", update, tmp3, onSaveFailed);
  }
}
export { removeInactiveFavoriteThreads };
export function pruneInactiveFavoriteThreads() {
  const self = this;
  const apply = closure_44.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function addFavoriteCategory() {
  const self = this;
  const apply = closure_45.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function addFavoriteChannelsToCategory() {
  const self = this;
  const apply = closure_46.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function removeFavoriteCategory(id) {
  removeFavoriteChannel(id);
}
export function autoAddJoinedThreadToFavorites() {
  const self = this;
  const apply = closure_47.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function setFavoritesAutoAddJoinedThreads(autoAdd) {
  _require = autoAdd;
  const autoAddJoinedThreads = autoAdd !== closure_13;
  dependencyMap = autoAdd === closure_15;
  ({ update, batched } = {
    update(autoAddJoinedThreads) {
      let tmp3 = autoAddJoinedThreads.autoAddJoinedThreads !== autoAddJoinedThreads;
      if (!tmp3) {
        tmp3 = autoAddJoinedThreads.autoAddJoinedThreadsPerGuild !== autoAddJoinedThreadsPerGuild;
      }
      if (tmp3) {
        if (closure_0 !== gesture) {
          if (tmp7) {
            autoAddJoinedThreads.autoAddJoinedThreads = autoAddJoinedThreads;
            autoAddJoinedThreads.autoAddJoinedThreadsPerGuild = autoAddJoinedThreadsPerGuild;
          }
          tmp3 = tmp7;
        } else {
          const favoriteChannels = autoAddJoinedThreads.favoriteChannels;
          let str = closure_2_16.trim();
          let tmp10 = favoriteChannels;
          let tmp11;
          const formatted = str.toLowerCase();
          const keys = Object.keys();
          if (keys !== undefined) {
            let CATEGORY = keys[tmp];
            while (CATEGORY !== undefined) {
              str = favoriteChannels[CATEGORY];
              if (str.type !== preloaded_user_settings.FavoriteChannelType.CATEGORY) {
                continue;
              } else {
                let str2 = str.nickname;
                let str3 = str2.trim();
                str = str3.toLowerCase();
                tmp11 = CATEGORY;
                if (str === formatted) {
                  break;
                }
              }
              continue;
            }
          }
          if (null == tmp11) {
            str = dependencyMap;
            cleanFavoriteChannels(favoriteChannels);
            tmp10 = importDefault;
            if (obj5.size(favoriteChannels) >= nativeID) {
              CATEGORY = { limit: tmp25, canUpsell: false };
              let tmp14 = CATEGORY;
            } else {
              const favoritesLimits = FavoritesHooks.getFavoritesLimits();
              ({ favoriteLimit, canUpsellFavoriteLimit } = favoritesLimits);
              CATEGORY = preloaded_user_settings.FavoriteChannelType.CATEGORY;
              tmp14 = null;
              if (preloaded_user_settings.FavoriteChannelType.CATEGORY !== CATEGORY) {
                CATEGORY = tmp10(12).filter(favoriteChannels, (type) => type.type !== closure_1_0(dependencyMap[15]).FavoriteChannelType.CATEGORY).length;
                tmp14 = null;
                if (CATEGORY >= favoriteLimit) {
                  CATEGORY = { limit: favoriteLimit, canUpsell: canUpsellFavoriteLimit };
                  tmp14 = CATEGORY;
                }
                const tmp10Result = tmp10(12);
              }
              const tmp22Result = FavoritesHooks;
            }
            if (null == tmp14) {
              str = createFavoriteCategory;
              tmp11 = createFavoriteCategory(favoriteChannels, closure_2_16);
            } else if (!tmp14.canUpsell) {
              const obj = { title: null, body: null };
              const intl = util.intl;
              obj.title = intl.string(util.t["+XYXtZ"]);
              const intl2 = util.intl;
              const obj2 = { count: tmp14.limit };
              obj.body = intl2.formatToPlainString(util.t.JaIyFi, obj2);
              tmp10(5669).show(obj);
              const tmp10Result2 = tmp10(5669);
            }
            str = tmp10(10797)(CATEGORY);
            obj5 = applyDefault;
          }
        }
      }
      return tmp3;
    }
  });
  if (batched === undefined) {
    batched = false;
  }
  const PreloadedUserSettingsActionCreators = require("UserSettingsProtoActionCreators").PreloadedUserSettingsActionCreators;
  const UserSettingsDelay = require("UserSettingsProtoActionCreators").UserSettingsDelay;
  PreloadedUserSettingsActionCreators.updateAsync("favorites", update, batched ? UserSettingsDelay.FREQUENT_USER_ACTION : UserSettingsDelay.INFREQUENT_USER_ACTION, onSaveFailed);
}
export function setFavoritesPruneInactiveThreads(value, pruneInactiveThreadsDays, first3) {
  _require = value;
  dependencyMap = first3;
  ({ update, batched } = {
    update(arg0) {
      const BoolValue = wrappers.BoolValue;
      arg0.pruneInactiveThreads = BoolValue.create({ value });
      if (value) {
        arg0.pruneInactiveThreadsDays = pruneInactiveThreadsDays;
        arg0.pruneAllFavoritedThreads = closure_2 === closure_2_17;
      }
      const obj = { value };
    }
  });
  if (batched === undefined) {
    batched = false;
  }
  const PreloadedUserSettingsActionCreators = require("UserSettingsProtoActionCreators").PreloadedUserSettingsActionCreators;
  const UserSettingsDelay = require("UserSettingsProtoActionCreators").UserSettingsDelay;
  return PreloadedUserSettingsActionCreators.updateAsync("favorites", update, batched ? UserSettingsDelay.FREQUENT_USER_ACTION : UserSettingsDelay.INFREQUENT_USER_ACTION, onSaveFailed);
}
export function setFavoriteCategoriesCollapsed(arg0, id) {
  _require = arg0;
  closure_1 = id;
  const PreloadedUserSettingsActionCreators = require("UserSettingsProtoActionCreators").PreloadedUserSettingsActionCreators;
  PreloadedUserSettingsActionCreators.updateAsync("favorites", async function update(favoriteChannels) {
    let tmp = closure_1;
    if (null != closure_1) {
      items = [tmp];
      let keys = items;
    } else {
      const _Object = Object;
      keys = Object.keys(favoriteChannels.favoriteChannels);
    }
    tmp = keys[Symbol.iterator]();
  }, require("UserSettingsProtoActionCreators").UserSettingsDelay.FREQUENT_USER_ACTION, onSaveFailed);
}
export function updateFavoriteChannels(channelMoveUpdates) {
  _require = channelMoveUpdates;
  if (0 !== channelMoveUpdates.length) {
    let obj = {
      update(favoriteChannels) {
          const iter = dependencyMap[Symbol.iterator]();
          const nextResult = iter.next();
          while (iter !== undefined) {
            let tmp3 = nextResult;
            let id = nextResult.id;
            if (null != nextResult.position) {
              favoriteChannels.favoriteChannels[id].position = tmp3.position;
            }
            if (undefined !== tmp3.parent_id) {
              let parent_id = tmp3.parent_id;
              if (parent_id == null) {
                parent_id = parentId;
              }
              favoriteChannels.favoriteChannels[id].parentId = parent_id;
              let tmp11 = cleanupChannelParentId(favoriteChannels.favoriteChannels, id);
            }
            continue;
          }
          const result = FavoritesGuildAnalytics.trackFavoritesGuildOrderUpdated();
        }
    };
    ({ update, batched } = obj);
    if (batched === undefined) {
      batched = false;
    }
    const PreloadedUserSettingsActionCreators = require("UserSettingsProtoActionCreators").PreloadedUserSettingsActionCreators;
    const UserSettingsDelay = require("UserSettingsProtoActionCreators").UserSettingsDelay;
    let tmp3 = batched ? UserSettingsDelay.FREQUENT_USER_ACTION : UserSettingsDelay.INFREQUENT_USER_ACTION;
    PreloadedUserSettingsActionCreators.updateAsync("favorites", update, tmp3, onSaveFailed);
  }
}
export function updateFavoriteChannelParent(arg0, arg1) {
  _require = arg0;
  closure_1 = arg1;
  ({ update, batched } = {
    update(favoriteChannels) {
      let tmp2 = closure_1;
      if (closure_1 == null) {
        tmp2 = parentId;
      }
      favoriteChannels.favoriteChannels[closure_0].parentId = tmp2;
      favoriteChannels = favoriteChannels.favoriteChannels;
      if (null != favoriteChannels[closure_0]) {
        if (tmp3.parentId !== parentId) {
          let tmp5 = null;
          if (null != tmp3.parentId) {
            tmp5 = favoriteChannels[tmp3.parentId];
          }
          let tmp6 = null != tmp5;
          if (tmp6) {
            tmp6 = tmp5.type === preloaded_user_settings.FavoriteChannelType.CATEGORY;
          }
          if (!tmp6) {
            tmp3.parentId = tmp4;
          }
        }
      }
      const result = FavoritesGuildAnalytics.trackFavoritesGuildOrderUpdated();
    }
  });
  if (batched === undefined) {
    batched = false;
  }
  const PreloadedUserSettingsActionCreators = require("UserSettingsProtoActionCreators").PreloadedUserSettingsActionCreators;
  const UserSettingsDelay = require("UserSettingsProtoActionCreators").UserSettingsDelay;
  PreloadedUserSettingsActionCreators.updateAsync("favorites", update, batched ? UserSettingsDelay.FREQUENT_USER_ACTION : UserSettingsDelay.INFREQUENT_USER_ACTION, onSaveFailed);
}
export function toggleFavoriteGuildMuted() {
  ({ update, batched } = {
    update(muted) {
      muted.muted = !muted.muted;
    }
  });
  if (batched === undefined) {
    batched = false;
  }
  const PreloadedUserSettingsActionCreators = UserSettingsProtoActionCreators.PreloadedUserSettingsActionCreators;
  const UserSettingsDelay = UserSettingsProtoActionCreators.UserSettingsDelay;
  PreloadedUserSettingsActionCreators.updateAsync("favorites", update, batched ? UserSettingsDelay.FREQUENT_USER_ACTION : UserSettingsDelay.INFREQUENT_USER_ACTION, onSaveFailed);
}
export function resetFavoritesGuild() {
  ({ update, batched } = {
    update(arg0) {
      arg0.favoriteChannels = {};
      arg0.guildVisible = undefined;
      arg0.muted = false;
      arg0.autoAddJoinedThreads = false;
      arg0.autoAddJoinedThreadsPerGuild = false;
      arg0.pruneInactiveThreads = undefined;
      arg0.pruneInactiveThreadsDays = 0;
      arg0.pruneAllFavoritedThreads = false;
    }
  });
  if (batched === undefined) {
    batched = false;
  }
  const PreloadedUserSettingsActionCreators = UserSettingsProtoActionCreators.PreloadedUserSettingsActionCreators;
  const UserSettingsDelay = UserSettingsProtoActionCreators.UserSettingsDelay;
  PreloadedUserSettingsActionCreators.updateAsync("favorites", update, batched ? UserSettingsDelay.FREQUENT_USER_ACTION : UserSettingsDelay.INFREQUENT_USER_ACTION, onSaveFailed);
  const result = DismissibleContentFrameworkActionCreators.resetDismissibleContentFrameworkStore();
  resetFatigueCooldown();
  const obj = {
    update(arg0) {
      arg0.favoriteChannels = {};
      arg0.guildVisible = undefined;
      arg0.muted = false;
      arg0.autoAddJoinedThreads = false;
      arg0.autoAddJoinedThreadsPerGuild = false;
      arg0.pruneInactiveThreads = undefined;
      arg0.pruneInactiveThreadsDays = 0;
      arg0.pruneAllFavoritedThreads = false;
    }
  };
  const tmp3 = batched ? UserSettingsDelay.FREQUENT_USER_ACTION : UserSettingsDelay.INFREQUENT_USER_ACTION;
  const tmpResult = DismissibleContentFrameworkActionCreators;
  const result1 = UserSettingsProtoActionCreators.removeDismissedContent(dismissible_content.DismissibleContent.FAVORITES_GUILD_SUGGESTIONS);
  const tmpResult2 = UserSettingsProtoActionCreators;
}
export function setFavoritesGuildVisibility(arg0) {
  _require = arg0;
  if (server_context_menu === undefined) {
    const str = "settings_page";
  }
  ({ update, batched } = {
    update(guildVisible) {
      value = undefined;
      if (guildVisible.guildVisible != null) {
        value = iter.value;
      }
      if (value === value) {
        return false;
      } else {
        const BoolValue = wrappers.BoolValue;
        const obj = { value };
        guildVisible.guildVisible = BoolValue.create(obj);
        const result = FavoritesGuildAnalytics.trackFavoritesGuildVisibilitySettingToggled(settings_page, value);
      }
    }
  });
  if (batched === undefined) {
    batched = false;
  }
  const PreloadedUserSettingsActionCreators = require("UserSettingsProtoActionCreators").PreloadedUserSettingsActionCreators;
  const UserSettingsDelay = require("UserSettingsProtoActionCreators").UserSettingsDelay;
  PreloadedUserSettingsActionCreators.updateAsync("favorites", update, batched ? UserSettingsDelay.FREQUENT_USER_ACTION : UserSettingsDelay.INFREQUENT_USER_ACTION, onSaveFailed);
}
export function setFavoritesGuildVisibilityFromSettings(value) {
  _require = value;
  const settings_page = "settings_page";
  ({ update, batched } = {
    update(guildVisible) {
      value = undefined;
      if (guildVisible.guildVisible != null) {
        value = iter.value;
      }
      if (value === value) {
        return false;
      } else {
        const BoolValue = wrappers.BoolValue;
        const obj = { value };
        guildVisible.guildVisible = BoolValue.create(obj);
        const result = FavoritesGuildAnalytics.trackFavoritesGuildVisibilitySettingToggled(settings_page, value);
      }
    }
  });
  if (batched === undefined) {
    batched = false;
  }
  const PreloadedUserSettingsActionCreators = require("UserSettingsProtoActionCreators").PreloadedUserSettingsActionCreators;
  const UserSettingsDelay = require("UserSettingsProtoActionCreators").UserSettingsDelay;
  PreloadedUserSettingsActionCreators.updateAsync("favorites", update, batched ? UserSettingsDelay.FREQUENT_USER_ACTION : UserSettingsDelay.INFREQUENT_USER_ACTION, onSaveFailed);
  let isFavoritesGuildIdResult = !value;
  if (!value) {
    isFavoritesGuildIdResult = tmp(5116).isFavoritesGuildId(SelectedGuildStore.getGuildId());
    const tmpResult = tmp(5116);
  }
  if (isFavoritesGuildIdResult) {
    tmp(1099).transitionTo(closure_22.ME);
    const tmpResult2 = tmp(1099);
  }
  const tmp3 = batched ? UserSettingsDelay.FREQUENT_USER_ACTION : UserSettingsDelay.INFREQUENT_USER_ACTION;
}