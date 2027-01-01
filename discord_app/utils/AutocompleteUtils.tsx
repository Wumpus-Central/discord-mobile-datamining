// discord_app/utils/AutocompleteUtils.tsx
import LoggerDefault from "../modules/debug/Logger.tsx";
import SnowflakeUtilsDefault from "SnowflakeUtils.tsx";
import applyDefault from "../../_runtime/00012_apply.js";
import util from "../intl/index.native.tsx";
import GlobalUtils from "GlobalUtils.tsx";
import StringUtils from "StringUtils.tsx";
import UserSettingsProtoActionCreators from "../modules/user_settings/UserSettingsProtoActionCreators.tsx";
import PermissionUtilsAll from "PermissionUtils.tsx";
import UserUtilsDefault from "UserUtils.tsx";
import RegexUtilsDefault from "RegexUtils.tsx";
import StickersTypes from "../modules/stickers/StickersTypes.tsx";
import fuzzysearchDefault from "../../_runtime/06798_fuzzysearch.js";
import autocompleter_sortByMatchScoreDefault from "../modules/autocompleter/sortByMatchScore.tsx";
import GuildUtilsDefault from "GuildUtils.tsx";
import isSoundValidDefault from "../modules/premium/sounds/soundmoji/utils/isSoundValid.tsx";
import OnboardingHomeUtils from "../modules/guild_onboarding_home/OnboardingHomeUtils.tsx";
import useGuildOnboardingAvailable from "../modules/guild_onboarding/useGuildOnboardingAvailable.tsx";
import compareChannelsByScoreAndPositionDefault from "../modules/channel_text_area/compareChannelsByScoreAndPosition.tsx";
import _slicedToArray from "../../_runtime/metro/00032__.js";
import EmojiStore from "../modules/emojis/EmojiStore.tsx";
import SoundboardStore from "../modules/soundboard/SoundboardStore.tsx";
import StickersPersistedStore from "../modules/stickers/StickersPersistedStore.tsx";
import StickersStore from "../modules/stickers/StickersStore.tsx";
import ActiveJoinedThreadsStore from "../modules/threads/ActiveJoinedThreadsStore.tsx";
import JoinedThreadsStore from "../modules/threads/JoinedThreadsStore.tsx";
import UserRecord from "../records/UserRecord.tsx";
import ChannelStore from "../stores/ChannelStore.tsx";
import FrecencyStore from "../stores/FrecencyStore.tsx";
import GuildChannelStore_mod from "../stores/GuildChannelStore.tsx";
import GuildMemberStore from "../stores/GuildMemberStore.tsx";
import GuildRoleStore from "../stores/GuildRoleStore.tsx";
import GuildStore from "../stores/GuildStore.tsx";
import MessageStore from "../stores/MessageStore.tsx";
import PermissionStore from "../stores/PermissionStore.tsx";
import PresenceStore from "../stores/PresenceStore.tsx";
import RelationshipStore from "../stores/RelationshipStore.tsx";
import SelectedChannelStore from "../stores/SelectedChannelStore.tsx";
import SelectedGuildStore from "../stores/SelectedGuildStore.tsx";
import UserStore from "../stores/UserStore.tsx";
import SKUStore from "../stores/game_store/SKUStore.tsx";

const require = globalThis.__r;

require = fn;
function NOOP() {
  return true;
}
function calculateScore() {
  let num = score;
  if (score === undefined) {
    num = 0;
  }
  let num2 = boosters;
  const result = 1000 * num;
  if (boosters == null) {
    num2 = 1;
  }
  return result * num2;
}
function getMatchValue(toLocaleLowerCaseResult1, normalizedQuery) {
  ({ exactQuery, containQuery, queryLower } = normalizedQuery);
  if (flag === undefined) {
    flag = true;
  }
  try {
    if (exactQuery.test(toLocaleLowerCaseResult1)) {
      let num5 = 7;
      if (toLocaleLowerCaseResult1.toLocaleLowerCase() === queryLower) {
        num5 = c46;
      }
      return num5;
    } else if (containQuery.test(toLocaleLowerCaseResult1)) {
      return 5;
    } else if (
      (function multiTokenMatch(queryLower, toLocaleLowerCaseResult1) {
        closure_0 = toLocaleLowerCaseResult1;
        const parts = queryLower.split(/(?:,| )+/);
        return parts.every((item) => {
          const regExp = new RegExp(RegexUtilsDefault.escape(item), "i");
          return regExp.test(closure_0);
        });
      })(queryLower, toLocaleLowerCaseResult1)
    ) {
      return 3;
    } else {
      if (flag) {
        if (fuzzysearchDefault(queryLower, toLocaleLowerCaseResult1)) {
          return 1;
        }
      }
      return 0;
    }
  } catch (tmp4) {
    logger.error(tmp4);
  }
}
function isValidGuildMember(joinedAt) {
  joinedAt = undefined;
  if (joinedAt != null) {
    joinedAt = joinedAt.joinedAt;
  }
  return null != joinedAt && !joinedAt.isPending;
}
function getSearchNames(arg0) {
  const stripDiacriticsResult = StringUtils.stripDiacritics(arg0);
  items = [stripDiacriticsResult];
  let normalizeResult = stripDiacriticsResult;
  if (!obj2.test(stripDiacriticsResult)) {
    const normalizer = StringUtils;
    normalizeResult = normalizer.normalize(stripDiacriticsResult);
  }
  items[1] = normalizeResult;
  return items;
}
function getRecordSearchNames(item10021, toLocaleLowerCaseResult) {
  value = weakMap.get(item10021);
  let name;
  if (value != null) {
    name = value.name;
  }
  if (name === toLocaleLowerCaseResult) {
    return value.variants;
  } else {
    const stripDiacriticsResult = StringUtils.stripDiacritics(toLocaleLowerCaseResult);
    items = [stripDiacriticsResult];
    let normalizeResult = stripDiacriticsResult;
    if (!obj4.test(stripDiacriticsResult)) {
      const normalizer = StringUtils;
      normalizeResult = normalizer.normalize(stripDiacriticsResult);
    }
    items[1] = normalizeResult;
    const obj2 = { name: toLocaleLowerCaseResult, variants: items };
    const result = weakMap.set(item10021, obj2);
    return items;
  }
}
function queryMemberList(arg0) {
  ({ query, members, limit, filter, boosters } = arg0);
  const users = UserStore.getUsers();
  const guildId = SelectedGuildStore.getGuildId();
  const toLocaleLowerCaseResult = query.toLocaleLowerCase();
  const normalizer = StringUtils;
  const normalizeResult = normalizer.normalize(toLocaleLowerCaseResult);
  items = [];
  items1 = [];
  let num = 0;
  let num2 = 0;
  if (0 < members.length) {
    do {
      let tmp5 = members[num2];
      if (tmp5 instanceof UserRecord) {
        let nick1 = GuildMemberStore.getNick(guildId, tmp5.id);
        let toLocaleLowerCaseResult1;
        if (nick1 != null) {
          toLocaleLowerCaseResult1 = nick1.toLocaleLowerCase();
        }
        let str = toLocaleLowerCaseResult1;
        let tmp9 = tmp5;
      } else {
        let nick = tmp5.nick;
        if (nick != null) {
          str = nick.toLocaleLowerCase();
        }
        tmp9 = users[tmp5.userId];
      }
      let obj2 = UserUtilsDefault;
      let globalName = obj2.getGlobalName(tmp9);
      if (globalName != null) {
        let str2 = globalName.toLocaleLowerCase();
      }
      let sum = num;
      if (null != tmp9) {
        if (null == filter) {
          let username = tmp9.username;
          let str3 = username.toLocaleLowerCase();
          let obj4 = StringUtils;
          let str4 = obj4.stripDiacritics(str3);
          let normalizer2 = StringUtils;
          let str5 = normalizer2.normalize(str4);
          if (null == str) {
            let items2 = [null, null];
          } else {
            let tmp16Result = StringUtils;
            let stripDiacriticsResult = tmp16Result.stripDiacritics(str);
            items2 = [stripDiacriticsResult];
            let normalizer3 = StringUtils;
            items2[1] = normalizer3.normalize(stripDiacriticsResult);
          }
          let tmp19 = _slicedToArray(items2, 2);
          [str6, str7] = tmp19;
          if (null == str2) {
            let items3 = [null, null];
          } else {
            let tmp16Result2 = StringUtils;
            let stripDiacriticsResult1 = tmp16Result2.stripDiacritics(str2);
            items3 = [stripDiacriticsResult1];
            let normalizer4 = StringUtils;
            items3[1] = normalizer4.normalize(stripDiacriticsResult1);
          }
          let tmp18Result = _slicedToArray(items3, 2);
          [str8, str9] = tmp18Result;
          if (!tmp) {
            if (str3.substring(0, toLocaleLowerCaseResult.length) !== toLocaleLowerCaseResult) {
              if (str4.substring(0, toLocaleLowerCaseResult.length) !== toLocaleLowerCaseResult) {
                let substr;
                if (str != null) {
                  substr = str.substring(0, toLocaleLowerCaseResult.length);
                }
                if (substr !== toLocaleLowerCaseResult) {
                  let substr1;
                  if (str6 != null) {
                    substr1 = str6.substring(0, toLocaleLowerCaseResult.length);
                  }
                  if (substr1 !== toLocaleLowerCaseResult) {
                    let substr2;
                    if (str2 != null) {
                      substr2 = str2.substring(0, toLocaleLowerCaseResult.length);
                    }
                    if (substr2 !== toLocaleLowerCaseResult) {
                      let substr3;
                      if (str8 != null) {
                        substr3 = str8.substring(0, toLocaleLowerCaseResult.length);
                      }
                      if (substr3 !== toLocaleLowerCaseResult) {
                        if (str5.substring(0, normalizeResult.length) !== normalizeResult) {
                          let substr4;
                          if (str7 != null) {
                            substr4 = str7.substring(0, normalizeResult.length);
                          }
                          if (substr4 !== normalizeResult) {
                            let substr5;
                            if (str9 != null) {
                              substr5 = str9.substring(0, normalizeResult.length);
                            }
                            if (substr5 !== normalizeResult) {
                              let tmp33 = num < 50;
                              if (num < 50) {
                                let tmp28 =
                                  fuzzysearchDefault(toLocaleLowerCaseResult, str4) ||
                                  fuzzysearchDefault(normalizeResult, str5);
                                if (!tmp28) {
                                  let tmp29 = null != str6 && fuzzysearchDefault(toLocaleLowerCaseResult, str6);
                                  tmp28 = tmp29;
                                }
                                if (!tmp28) {
                                  let tmp30 = null != str7 && fuzzysearchDefault(normalizeResult, str7);
                                  tmp28 = tmp30;
                                }
                                if (!tmp28) {
                                  let tmp31 = null != str8 && fuzzysearchDefault(toLocaleLowerCaseResult, str8);
                                  tmp28 = tmp31;
                                }
                                if (!tmp28) {
                                  let tmp32 = null != str9 && fuzzysearchDefault(normalizeResult, str9);
                                  tmp28 = tmp32;
                                }
                                tmp33 = tmp28;
                              }
                              sum = num;
                              if (tmp33) {
                                let obj = {
                                  type: AutocompleterResultTypes.USER,
                                  record: tmp9,
                                  score: null,
                                  comparator: null,
                                  sortable: null,
                                };
                                let num3;
                                if (boosters != null) {
                                  num3 = boosters[tmp9.id];
                                }
                                if (num3 == null) {
                                  num3 = 1;
                                }
                                obj.score = 1000 * num3;
                                let tmp35 = str2;
                                if (str2 == null) {
                                  tmp35 = str;
                                }
                                if (tmp35 == null) {
                                  tmp35 = str3;
                                }
                                obj.comparator = tmp35;
                                let tmp36 = str8;
                                if (str8 == null) {
                                  tmp36 = str6;
                                }
                                if (tmp36 == null) {
                                  tmp36 = str4;
                                }
                                obj.sortable = tmp36;
                                let arr = items1.push(obj);
                                sum = num + 1;
                              }
                            }
                          }
                        }
                        let obj3 = {
                          type: AutocompleterResultTypes.USER,
                          record: tmp9,
                          score: null,
                          comparator: null,
                          sortable: null,
                        };
                        let num4;
                        if (boosters != null) {
                          num4 = boosters[tmp9.id];
                        }
                        if (num4 == null) {
                          num4 = 1;
                        }
                        obj3.score = 1000 * num4;
                        let tmp39 = str2;
                        if (str2 == null) {
                          tmp39 = str;
                        }
                        if (tmp39 == null) {
                          tmp39 = str3;
                        }
                        obj3.comparator = tmp39;
                        let tmp40 = str8;
                        if (str8 == null) {
                          tmp40 = str6;
                        }
                        if (tmp40 == null) {
                          tmp40 = str4;
                        }
                        obj3.sortable = tmp40;
                        let arr2 = items.push(obj3);
                        sum = num;
                      }
                    }
                  }
                }
              }
            }
          }
          let obj5 = {
            type: AutocompleterResultTypes.USER,
            record: tmp9,
            score: null,
            comparator: null,
            sortable: null,
          };
          let num5 = c46;
          let num6;
          if (boosters != null) {
            num6 = boosters[tmp9.id];
          }
          if (num5 === undefined) {
            num5 = 0;
          }
          if (num6 == null) {
            num6 = 1;
          }
          obj5.score = 1000 * num5 * num6;
          if (str2 == null) {
            str2 = str;
          }
          if (str2 == null) {
            str2 = str3;
          }
          obj5.comparator = str2;
          if (str8 == null) {
            str8 = str6;
          }
          if (str8 == null) {
            str8 = str4;
          }
          obj5.sortable = str8;
          let arr3 = items.push(obj5);
          sum = num;
        } else {
          sum = num;
        }
      }
      num2 = num2 + 1;
      num = sum;
    } while (num2 < length);
  }
  const sorted = items.sort(autocompleter_sortByMatchScoreDefault);
  let combined = items;
  if (items.length < limit) {
    const sorted1 = items1.sort(autocompleter_sortByMatchScoreDefault);
    const _Math = Math;
    combined = items.concat(items1.slice(0, Math.max(0, limit - items.length)));
  }
  if (combined.length > limit) {
    combined.length = limit;
  }
  return combined;
}
function getPriorityForStickerMetadataType(type) {
  if (StickersTypes.StickerMetadataTypes.STICKER_NAME === type) {
    return 11;
  } else if (StickersTypes.StickerMetadataTypes.CORRELATED_EMOJI === type) {
    return 6;
  } else if (StickersTypes.StickerMetadataTypes.TAG === type) {
    return 1;
  } else {
    if (StickersTypes.StickerMetadataTypes.GUILD_NAME !== type) {
      if (StickersTypes.StickerMetadataTypes.PACK_NAME !== type) {
        return 1;
      }
    }
    return 8;
  }
}
function isPartialTypeMatch(arg0, arg1) {
  let tmp = arg0 === GUILD_SELECTABLE_CHANNELS_KEY;
  if (tmp) {
    tmp = closure_1_16(arg1);
  }
  return tmp;
}
function createSearchQuery(query) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  let flag2 = flag;
  if (flag === undefined) {
    flag2 = false;
  }
  const toLocaleLowerCaseResult = query.toLocaleLowerCase();
  const str = RegexUtilsDefault.escape(toLocaleLowerCaseResult);
  let replaced = str;
  if (flag2) {
    replaced = str.replace(" ", "( |-)");
  }
  const obj2 = {};
  const obj3 = { queryLower: toLocaleLowerCaseResult, exactQuery: null, containQuery: null, isFullMatch: null };
  const regExp = new RegExp("^" + replaced, "i");
  obj3.exactQuery = regExp;
  const regExp1 = new RegExp(replaced, "i");
  obj3.containQuery = regExp1;
  obj3.isFullMatch = flag2;
  merged = Object.assign(obj3);
  const normalizer = StringUtils;
  if (flag === undefined) {
    flag = false;
  }
  const toLocaleLowerCaseResult1 = normalizer.normalize(query.toLocaleLowerCase()).toLocaleLowerCase();
  const normalizeResult = normalizer.normalize(query.toLocaleLowerCase());
  const str4 = RegexUtilsDefault.escape(toLocaleLowerCaseResult1);
  let replaced1 = str4;
  if (flag) {
    replaced1 = str4.replace(" ", "( |-)");
  }
  const obj4 = { queryLower: toLocaleLowerCaseResult1, exactQuery: null, containQuery: null, isFullMatch: null };
  const regExp2 = new RegExp("^" + replaced1, "i");
  obj4.exactQuery = regExp2;
  const regExp3 = new RegExp(replaced1, "i");
  obj4.containQuery = regExp3;
  obj4.isFullMatch = flag;
  obj2.normalizedQuery = obj4;
  return obj2;
}
function getLiteralMatchValue(toLocaleLowerCaseResult, nextResult, flag, recordSearchNames) {
  [tmp] = recordSearchNames;
  const tmp3 = getMatchValue(toLocaleLowerCaseResult, nextResult, flag);
  let bound = tmp3;
  if (tmp3 !== c46) {
    bound = tmp3;
    if (tmp !== toLocaleLowerCaseResult) {
      const _Math = Math;
      bound = Math.max(tmp3, getMatchValue(tmp, nextResult, flag));
    }
  }
  return bound;
}
function getLookalikeMatchValue(normalizedQuery, flag, recordSearchNames) {
  [tmp, tmp2] = recordSearchNames;
  if (tmp2 !== tmp) {
    if (null != normalizedQuery.normalizedQuery) {
      const index = items1.indexOf(getMatchValue(tmp2, normalizedQuery.normalizedQuery, flag));
      let num3 = 0;
      if (-1 !== index) {
        const _Math = Math;
        num3 = items1[Math.min(Math, index + 1, items1.length - 1)];
      }
      return num3;
    }
  }
  return 0;
}
function getBestScore(toLocaleLowerCaseResult, items1, flag, recordSearchNames) {
  let num = 0;
  let tmp = null;
  flag = false;
  const iter = items1[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    let tmp9 = getLiteralMatchValue(toLocaleLowerCaseResult, nextResult, flag, recordSearchNames);
    if (tmp9 > 0) {
      let tmp18 = !flag;
      if (flag) {
        tmp18 = tmp10 > num;
      }
      if (tmp18) {
        num = tmp9;
        tmp = nextResult;
        flag = true;
      }
    } else if (!flag) {
      let tmp14 = getLookalikeMatchValue(tmp3, flag, recordSearchNames);
      if (tmp14 > num) {
        num = tmp14;
        tmp = nextResult;
      }
    }
    continue;
  }
  if (null != tmp) {
    if (tmp.isFullMatch) {
      items1.length = 0;
    } else {
      items1.splice(items1.indexOf(tmp), 1);
    }
  }
  return num;
}
function getGuildName(guild_id, arg1) {
  if (null != guild_id.guild_id) {
    let tmp2 = arg1[guild_id.guild_id];
    if (null == tmp2) {
      const guild = GuildStore.getGuild(guild_id.guild_id);
      let toLocaleLowerCaseResult;
      if (guild != null) {
        const name = guild.name;
        toLocaleLowerCaseResult = name.toLocaleLowerCase();
      }
      arg1[guild_id.guild_id] = toLocaleLowerCaseResult;
      tmp2 = toLocaleLowerCaseResult;
    }
    return tmp2;
  }
}
function getCategoryName(parent_id, arg1) {
  if (null != parent_id.parent_id) {
    let tmp2 = arg1[parent_id.parent_id];
    if (null == tmp2) {
      const channel = ChannelStore.getChannel(parent_id.parent_id);
      let toLocaleLowerCaseResult;
      if (channel != null) {
        const name = channel.name;
        toLocaleLowerCaseResult = name.toLocaleLowerCase();
      }
      arg1[parent_id.parent_id] = toLocaleLowerCaseResult;
      tmp2 = toLocaleLowerCaseResult;
    }
    return tmp2;
  }
}
const InAppNavigationRecord = fn(6271);
({ InAppNavigationRecord: hasOwnProperty, InAppNavigationType: closure_6 } = InAppNavigationRecord);
const ChannelRecord = fn(5253);
({
  ChannelRecordBase: map1,
  isGuildChannelType: closure_14,
  isGuildSelectableChannelType: closure_15,
  isGuildVocalChannelType: closure_16,
  isThread: closure_17,
  PrivateChannelRecord: closure_18,
  UnknownChannelRecord: closure_19,
} = ChannelRecord);
const isEveryoneRole = fn(5306).isEveryoneRole;
let GuildChannelStore = fn(5329);
const GUILD_SELECTABLE_CHANNELS_KEY = GuildChannelStore.GUILD_SELECTABLE_CHANNELS_KEY;
const GUILD_VOCAL_CHANNELS_KEY = GuildChannelStore.GUILD_VOCAL_CHANNELS_KEY;
let GuildChannelStore = GuildChannelStore_mod;
const Constants = fn(1071);
({ Permissions: closure_38, GuildFeatures: closure_39, ChannelTypes } = Constants);
({ SKUTypes: closure_41, MAX_AUTOCOMPLETE_RESULTS: closure_42 } = Constants);
fn(6796).AutocompleterResultTypes;
const StaticChannelId = fn(5256).StaticChannelId;
const logger = new LoggerDefault("AutocompleteUtils");
let c46 = 10;
let tmp7 = /(\t|\s)/;
const re48 = tmp7;
let closure_49 = [];
const MENTION_EVERYONE = fn(6797).default.MENTION_EVERYONE;
const MENTION_HERE = fn(6797).default.MENTION_HERE;
const MENTION_GAME = fn(6797).default.MENTION_GAME;
const MENTION_TIMESTAMP = fn(6797).default.MENTION_TIMESTAMP;
const LAUNCHABLE_APPLICATIONS = fn(6797).default.LAUNCHABLE_APPLICATIONS;
class AutocompleteBoostersCache {
  constructor() {
    merged = Object.assign({
      lastFrecencyVersion: null,
      lastRelationshipVersion: null,
      lastPrivateChannelsVersion: null,
      cache: null,
    });
    map = new Map();
    merged[3] = map;
    return merged;
  }
}
const prototype = AutocompleteBoostersCache.prototype;
prototype["get"] = function get(arg0) {
  const self = this;
  if (this.isStale()) {
    const cache = self.cache;
    cache.clear();
  }
  const cache2 = self.cache;
  value = cache2.get(arg0);
  if (null != value) {
    return value;
  } else {
    const buildResult = self.build(arg0);
    const cache3 = self.cache;
    const result = cache3.set(arg0, buildResult);
    return buildResult;
  }
};
prototype["isStale"] = function isStale() {
  const self = this;
  const version = FrecencyStore.getVersion();
  const version1 = RelationshipStore.getVersion();
  const privateChannelsVersion = ChannelStore.getPrivateChannelsVersion();
  let flag =
    this.lastFrecencyVersion !== version ||
    self.lastRelationshipVersion !== version1 ||
    self.lastPrivateChannelsVersion !== privateChannelsVersion;
  if (flag) {
    self.lastFrecencyVersion = version;
    self.lastRelationshipVersion = version1;
    self.lastPrivateChannelsVersion = privateChannelsVersion;
    flag = true;
  }
  return flag;
};
prototype["build"] = function build(arg0) {
  let frequentlyWithoutFetchingLatest = FrecencyStore.getFrequentlyWithoutFetchingLatest();
  const reduced = frequentlyWithoutFetchingLatest.reduce((acc, id) => {
    let tmp = acc;
    scoreWithoutFetchingLatest = scoreWithoutFetchingLatest.getScoreWithoutFetchingLatest(id.id);
    if (scoreWithoutFetchingLatest > acc) {
      tmp = scoreWithoutFetchingLatest;
    }
    return tmp;
  }, 0);
  if (AutocompleterResultTypes.GUILD === arg0) {
    let found = frequentlyWithoutFetchingLatest.filter((item) => require("GuildRecordUtils").isGuildRecord(item));
  } else if (AutocompleterResultTypes.USER === arg0) {
    found = frequentlyWithoutFetchingLatest.filter((type) => {
      let tmp = type instanceof closure_1_13;
      if (tmp) {
        tmp = type.type === constants.DM;
      }
      return tmp;
    });
  } else {
    if (AutocompleterResultTypes.GROUP_DM === arg0) {
      found = frequentlyWithoutFetchingLatest.filter(
        (isMultiUserDM) => isMultiUserDM instanceof closure_1_13 && isMultiUserDM.isMultiUserDM(),
      );
    } else if (AutocompleterResultTypes.TEXT_CHANNEL !== arg0) {
      found = [];
      if (AutocompleterResultTypes.VOICE_CHANNEL === arg0) {
        found = frequentlyWithoutFetchingLatest.filter(
          (isGuildVocal) => isGuildVocal instanceof closure_1_13 && isGuildVocal.isGuildVocal(),
        );
      }
    }
    found = frequentlyWithoutFetchingLatest.filter((type) => {
      let tmp = type instanceof closure_1_13;
      if (tmp) {
        tmp = closure_1_15(type.type);
      }
      return tmp;
    });
  }
  frequentlyWithoutFetchingLatest = found[Symbol.iterator]();
};
let merged = Object.assign({
  lastFrecencyVersion: null,
  lastRelationshipVersion: null,
  lastPrivateChannelsVersion: null,
  cache: null,
});
let tmp6 = new LoggerDefault("AutocompleteUtils");
merged[3] = new Map();
let items = [GUILD_SELECTABLE_CHANNELS_KEY, GUILD_VOCAL_CHANNELS_KEY, ChannelTypes.GUILD_CATEGORY];
const weakMap = new WeakMap();
let items1 = [10, 7, 5, 3, 1];
const FunctionUtils = fn(2170);
let closure_73 = FunctionUtils.cachedFunction(() => {
  const channelsByRecipientId = new Map();
  const recipientsById = new Map();
  const recipients = [];
  const tmp3 = recipientsById(12);
  const tmp3Result = recipientsById(12)(ChannelStore.getMutablePrivateChannels());
  const iter = recipientsById(12)(ChannelStore.getMutablePrivateChannels()).values();
  const item = recipientsById(12)(ChannelStore.getMutablePrivateChannels())
    .values()
    .value()
    .forEach((isDM) => {
      if (isDM.isDM()) {
        const recipientId = isDM.getRecipientId();
        const user = UserStore.getUser(recipientId);
        let hasItem = null == recipientId || null == user;
        if (!hasItem) {
          hasItem = channelsByRecipientId.has(recipientId);
        }
        if (!hasItem) {
          const result = channelsByRecipientId.set(recipientId, isDM);
          const obj = { userId: recipientId, nick: RelationshipStore.getNickname(recipientId) };
          recipients.push(obj);
          const result1 = recipientsById.set(recipientId, user);
        }
      }
    });
  return { channelsByRecipientId, recipientsById, recipients };
});
const size = fn(2);
let result = size.fileFinishedImporting("utils/AutocompleteUtils.tsx");

export default {
  queryFriends(limit) {
    let num = limit.limit;
    if (num === undefined) {
      num = 10;
    }
    const obj = { query: limit.query, members: null, limit: null, filter: null };
    const friendIDs = RelationshipStore.getFriendIDs();
    const mapped = friendIDs.map((item) => user.getUser(item));
    obj.members = mapped.filter(GlobalUtils.isNotNullish);
    obj.limit = num;
    obj.filter = limit.filter;
    return queryMemberList(obj);
  },
  queryDMUsers(limit) {
    let num = limit.limit;
    if (num === undefined) {
      num = 10;
    }
    const obj = { query: limit.query, members: null, limit: null, filter: null };
    const dMUserIds = ChannelStore.getDMUserIds();
    const mapped = dMUserIds.map((item) => user.getUser(item));
    obj.members = mapped.filter(GlobalUtils.isNotNullish);
    obj.limit = num;
    obj.filter = limit.filter;
    return queryMemberList(obj);
  },
  queryChannelUsers(request) {
    ({ query, limit } = request);
    if (limit === undefined) {
      limit = 10;
    }
    let flag = request.request;
    if (flag === undefined) {
      flag = true;
    }
    let flag2 = request.checkRecentlyTalkedOnEmptyQuery;
    if (flag2 === undefined) {
      flag2 = true;
    }
    let flag3 = request.allowSnowflake;
    if (flag3 === undefined) {
      flag3 = false;
    }
    let channel1;
    const channel = ChannelStore.getChannel(request.channelId);
    if (null == channel) {
      return [];
    } else {
      channel1 = null;
      if (channel.isThread()) {
        channel1 = ChannelStore.getChannel(channel.parent_id);
      }
      if (channel1 == null) {
        channel1 = channel;
      }
      if (null == channel1) {
        return [];
      } else {
        if (channel1.isPrivate()) {
          const recipients = channel1.recipients;
          const mapped = recipients.map((userId) => {
            const obj = { userId, nick: null };
            nickname = nickname.getNickname(userId);
            if (nickname == null) {
              nickname = null;
            }
            obj.nick = nickname;
            return obj;
          });
          const currentUser = UserStore.getCurrentUser();
          let tmp6 = mapped;
          if (null != currentUser) {
            let obj2 = { userId: currentUser.id, nick: null };
            mapped.push(obj2);
            tmp6 = mapped;
          }
        } else {
          if (0 === query.length) {
            if (flag2) {
              const id = channel.id;
              const channel2 = ChannelStore.getChannel(id);
              closure_129_0 = channel2;
              if (null != id) {
                if (null != channel2) {
                  const messages = MessageStore.getMessages(id);
                  const reversed = applyDefault(messages.toArray()).reverse();
                  const tmp16Result = applyDefault(messages.toArray());
                  const mapped1 = reversed
                    .uniqBy((author) => author.author.id)
                    .map((author) => user.getUser(author.author.id));
                  const found = mapped1.filter((isNonUserBot) => {
                    if (null == isNonUserBot) {
                      return false;
                    } else if (isNonUserBot.isNonUserBot()) {
                      return false;
                    } else {
                      const guildId = channel.getGuildId();
                      let tmp3 = null == guildId;
                      if (!tmp3) {
                        const member = GuildMemberStore.getMember(guildId, isNonUserBot.id);
                        let joinedAt;
                        if (member != null) {
                          joinedAt = member.joinedAt;
                        }
                        tmp3 = null != joinedAt && !member.isPending;
                        const tmp7 = null != joinedAt && !member.isPending;
                      }
                      return tmp3;
                    }
                  });
                  const mapped2 = found.map((id) => {
                    const guildId = channel.getGuildId();
                    let member = null;
                    if (null != guildId) {
                      member = GuildMemberStore.getMember(guildId, id.id);
                    }
                    const obj = { type: AutocompleterResultTypes.USER, record: id, score: 0, comparator: null };
                    let nick;
                    if (member != null) {
                      nick = member.nick;
                    }
                    if (nick == null) {
                      nick = UserUtilsDefault.getName(id);
                    }
                    obj.comparator = nick;
                    return obj;
                  });
                  const uniqByResult = reversed.uniqBy((author) => author.author.id);
                  items = mapped2.take(limit).value();
                  const iter = mapped2.take(limit);
                }
                if (items.length > 0) {
                  return items;
                }
              }
              items = [];
            }
          }
          const members = GuildMemberStore.getMembers(channel1.guild_id);
          const found1 = members.filter(isValidGuildMember);
          tmp6 = found1;
          if (flag) {
            const members1 = GuildUtilsDefault.requestMembers(channel1.guild_id, query, limit);
            tmp6 = found1;
          }
        }
        const obj4 = {
          query,
          members: tmp6,
          limit,
          filter(user) {
            let isPrivateResult = channel1.isPrivate();
            if (!isPrivateResult) {
              const obj2 = { permission: constants2.VIEW_CHANNEL, user, context: channel1 };
              isPrivateResult = PermissionUtilsAll.can(obj2);
            }
            return isPrivateResult;
          },
          allowSnowflake: flag3,
        };
        return queryMemberList(obj4);
      }
    }
  },
  queryGuildUsers(request) {
    ({ guildId, query, limit } = request);
    if (limit === undefined) {
      limit = 10;
    }
    let flag = request.request;
    if (flag === undefined) {
      flag = true;
    }
    let flag2 = request.checkRecentlyTalkedOnEmptyQuery;
    if (flag2 === undefined) {
      flag2 = true;
    }
    ({ filter, allowSnowflake } = request);
    if (null == GuildStore.getGuild(guildId)) {
      return [];
    } else {
      if (0 === query.length) {
        if (flag2) {
          const channelId = SelectedChannelStore.getChannelId(guildId);
          const channel = ChannelStore.getChannel(channelId);
          if (null != channelId) {
            if (null != channel) {
              const messages = MessageStore.getMessages(channelId);
              const reversed = applyDefault(messages.toArray()).reverse();
              const tmp14Result = applyDefault(messages.toArray());
              const mapped = reversed
                .uniqBy((author) => author.author.id)
                .map((author) => user.getUser(author.author.id));
              const found = mapped.filter((isNonUserBot) => {
                if (null == isNonUserBot) {
                  return false;
                } else if (isNonUserBot.isNonUserBot()) {
                  return false;
                } else {
                  const guildId = channel.getGuildId();
                  let tmp3 = null == guildId;
                  if (!tmp3) {
                    const member = GuildMemberStore.getMember(guildId, isNonUserBot.id);
                    let joinedAt;
                    if (member != null) {
                      joinedAt = member.joinedAt;
                    }
                    tmp3 = null != joinedAt && !member.isPending;
                    const tmp7 = null != joinedAt && !member.isPending;
                  }
                  return tmp3;
                }
              });
              const mapped1 = found.map((id) => {
                const guildId = channel.getGuildId();
                let member = null;
                if (null != guildId) {
                  member = GuildMemberStore.getMember(guildId, id.id);
                }
                const obj = { type: AutocompleterResultTypes.USER, record: id, score: 0, comparator: null };
                let nick;
                if (member != null) {
                  nick = member.nick;
                }
                if (nick == null) {
                  nick = UserUtilsDefault.getName(id);
                }
                obj.comparator = nick;
                return obj;
              });
              const uniqByResult = reversed.uniqBy((author) => author.author.id);
              items = mapped1.take(limit).value();
              const iter = mapped1.take(limit);
            }
            if (items.length > 0) {
              return items;
            }
          }
          items = [];
        }
      }
      const members = GuildMemberStore.getMembers(guildId);
      const found1 = members.filter(isValidGuildMember);
      if (flag) {
        flag = query.length > 0;
      }
      if (flag) {
        const members1 = GuildUtilsDefault.requestMembers(guildId, query, limit);
      }
      let obj2 = { query, members: found1, limit, filter, allowSnowflake };
      return queryMemberList(obj2);
    }
  },
  queryUsers(limit) {
    let num = limit.limit;
    ({ query, filter, boosters } = limit);
    if (num === undefined) {
      num = 10;
    }
    return queryMemberList({
      query,
      members: limit.users,
      limit: num,
      filter,
      allowSnowflake: limit.allowSnowflake,
      boosters,
    });
  },
  queryAllUsers(request) {
    ({ query, limit } = request);
    ({ filter, boosters } = request);
    if (limit === undefined) {
      limit = 10;
    }
    let flag = request.request;
    if (flag === undefined) {
      flag = true;
    }
    let tmp = flag;
    if (flag) {
      tmp = query.length > 0;
    }
    if (tmp) {
      const members = GuildUtilsDefault.requestMembers(null, query, limit);
    }
    const obj2 = { query, limit, request: flag, filter, boosters, users: null };
    const tmp6Result = applyDefault(UserStore.getUsers());
    obj2.users = applyDefault(UserStore.getUsers()).values().value();
    return this.queryUsers(obj2);
  },
  queryChannels(guildId) {
    guildId = guildId.guildId;
    let type = guildId.type;
    if (type === undefined) {
      type = GUILD_SELECTABLE_CHANNELS_KEY;
    }
    let flag2 = guildId.allowEmptyQueries;
    if (flag2 === undefined) {
      flag2 = false;
    }
    ({ allowSnowflake, includeAllThreads } = guildId);
    (function getSeparatedQueries(query) {
      const parts = query.split(" ");
      const found = parts.filter((item) => "" !== item || flag);
      const mapped = found.map((item) => closure_1_66(item));
      if (query.includes(" ")) {
        mapped.unshift(closure_66(query, true));
      }
      return mapped;
    })(guildId.query, flag2);
    items = (function includesThreads(type) {
      let tmp = type === GUILD_SELECTABLE_CHANNELS_KEY;
      if (!tmp) {
        let tmp3 = type !== GUILD_VOCAL_CHANNELS_KEY;
        if (tmp3) {
          tmp3 = closure_1_17(type);
        }
        tmp = tmp3;
      }
      return tmp;
    })(type);
    if (null == guildId) {
      const values = applyDefault(ChannelStore.loadAllGuildAndPrivateChannelsFromDisk()).values();
      if (items) {
        let allActiveJoinedThreads = ActiveJoinedThreadsStore.computeAllActiveJoinedThreads();
      } else {
        allActiveJoinedThreads = [];
      }
      const tmp7Result = applyDefault(ChannelStore.loadAllGuildAndPrivateChannelsFromDisk());
      const valueResult = values.concat(allActiveJoinedThreads).value();
      const iter = values.concat(allActiveJoinedThreads);
      applyDefault.memoize(getSearchNames);
      items = [];
      const maxScore = FrecencyStore.getMaxScore();
      valueResult[Symbol.iterator]();
      includeAllThreads = 5;
      const tmp4Result = applyDefault;
    }
    let mapped = applyDefault(GuildChannelStore.getChannels(guildId)[type]).map((channel) => channel.channel);
    if (!items) {
      tmp14([]).value();
      const iter2 = tmp14([]);
    }
    if (includeAllThreads) {
      let allThreadsForGuild = ChannelStore.getAllThreadsForGuild(guildId);
    } else {
      allThreadsForGuild = ActiveJoinedThreadsStore.computeAllActiveJoinedThreads(guildId);
    }
    const tmp12Result = applyDefault(GuildChannelStore.getChannels(guildId)[type]);
  },
  queryGuilds(fuzzy) {
    ({ query, limit } = fuzzy);
    if (limit === undefined) {
      limit = 10;
    }
    let flag = fuzzy.fuzzy;
    if (flag === undefined) {
      flag = true;
    }
    ({ filter, allowSnowflake } = fuzzy);
    if (filter === undefined) {
      filter = NOOP;
    }
    let boosters = fuzzy.boosters;
    if (boosters === undefined) {
      boosters = {};
    }
    items = [];
    const guildsArray = GuildStore.getGuildsArray();
    for (const item10021 of guildsArray) {
      if (filter(item10021)) {
        let name = item10021.name;
        let toLocaleLowerCaseResult = name.toLocaleLowerCase();
        if (allowSnowflake) {
          if (query === item10021.id) {
            let tmp14 = c46;
            if (tmp14 > 0) {
              let obj = {
                type: AutocompleterResultTypes.GUILD,
                record: item10021,
                score: null,
                comparator: null,
                sortable: null,
              };
              obj.score = calculateScore(tmp15, boosters[item10021.id]);
              obj.comparator = item10021.name;
              obj.sortable = toLocaleLowerCaseResult;
              let arr = items.push(obj);
            }
          }
        }
        items1 = [tmp];
        tmp14 = getBestScore(
          toLocaleLowerCaseResult,
          items1,
          flag,
          getRecordSearchNames(item10021, toLocaleLowerCaseResult),
        );
      }
      continue;
    }
    const sorted = items.sort(autocompleter_sortByMatchScoreDefault);
    if (items.length > limit) {
      items.length = limit;
    }
    return items;
  },
  queryDMChannels(limit) {
    let num = limit.limit;
    if (num === undefined) {
      num = 10;
    }
    let boosters = limit.boosters;
    if (boosters === undefined) {
      boosters = {};
    }
    c0 = undefined;
    importDefault = undefined;
    const privateChannelsVersion = ChannelStore.getPrivateChannelsVersion();
    const version = RelationshipStore.getVersion();
    ({
      channelsByRecipientId: c0,
      recipientsById: c1,
      recipients,
    } = closure_73(privateChannelsVersion, version, UserStore.getUserStoreVersion()));
    let obj = { query: limit.query, members: recipients, limit: recipients.length, boosters };
    const tmp3 = closure_73(privateChannelsVersion, version, UserStore.getUserStoreVersion());
    items = [];
    const item = queryMemberList({
      query: limit.query,
      members: recipients,
      limit: recipients.length,
      boosters,
    }).forEach((record) => {
      value = _undefined.get(record.record.id);
      if (null != value) {
        const obj = {
          type: AutocompleterResultTypes.DM,
          record: value,
          score: record.score,
          comparator: UserUtilsDefault.getUserTag(_undefined2.get(record.record.id)),
          sortable: record.sortable,
        };
        items.push(obj);
      }
    });
    const sorted = items.sort(autocompleter_sortByMatchScoreDefault);
    if (items.length > num) {
      items.length = num;
    }
    return items;
  },
  queryGroupDMs(fuzzy) {
    ({ query, limit } = fuzzy);
    if (limit === undefined) {
      limit = 10;
    }
    let flag = fuzzy.fuzzy;
    if (flag === undefined) {
      flag = true;
    }
    let filter = fuzzy.filter;
    if (filter === undefined) {
      filter = NOOP;
    }
    let boosters = fuzzy.boosters;
    if (boosters === undefined) {
      boosters = {};
    }
    let obj;
    function normalizeName(toLocaleLowerCase) {
      obj = flag(obj[33]);
      const normalizer = flag(obj[33]);
      return obj.stripDiacritics(normalizer.normalize(toLocaleLowerCase.toLocaleLowerCase()));
    }
    let normalizer = flag(obj[33]);
    const stripDiacriticsResult = flag(obj[33]).stripDiacritics(normalizer.normalize(query.toLocaleLowerCase()));
    let obj2 = flag(obj[33]);
    const groupDMQueryTokens = flag(obj[43]).getGroupDMQueryTokens(query, flag, normalizeName);
    obj = { exactQuery: null, containQuery: null, queryLower: null };
    const obj3 = flag(obj[43]);
    const regExp = new RegExp("^" + normalizeName(obj[31]).escape(stripDiacriticsResult), "i");
    obj.exactQuery = regExp;
    const obj5 = normalizeName(obj[31]);
    const regExp1 = new RegExp(normalizeName(obj[31]).escape(stripDiacriticsResult), "i");
    obj.containQuery = regExp1;
    obj.queryLower = stripDiacriticsResult;
    const obj6 = normalizeName(obj[31]);
    const obj7 = normalizeName(obj[37]);
    const memoizeResult = normalizeName(obj[37]).memoize((id) => {
      const user = UserStore.getUser(id);
      let username;
      if (user != null) {
        username = user.username;
      }
      items = [username, ,];
      obj = UserUtilsDefault;
      items[1] = obj.getGlobalName(user);
      items[2] = RelationshipStore.getNickname(id);
      const found = items.filter(GlobalUtils.isNotNullish);
      const mapped = found.map(normalizeName);
      let num = 0;
      if (null != user) {
        const tmp5 = mapped[Symbol.iterator]();
        while (tmp5 !== undefined) {
          let _Math = Math;
          let _Math2 = Math;
          num = Math.max(num, Math.min(5, getMatchValue(tmp8, obj, flag)));
          continue;
        }
      }
      const obj2 = { score: num, names: null };
      let tmp14 = mapped;
      if (groupDMQueryTokens.length > 1) {
        items1 = [];
        const nicknames = GuildMemberStore.getNicknames(id);
        HermesBuiltin.arraySpread(nicknames.map(normalizeName), HermesBuiltin.arraySpread(mapped, 0));
        tmp14 = items1;
        const arraySpreadResult = HermesBuiltin.arraySpread(mapped, 0);
      }
      obj2.names = tmp14;
      return obj2;
    });
    let tmp5 = normalizeName(obj[37]);
    const tmp5Result = normalizeName(obj[37])(ChannelStore.getMutablePrivateChannels());
    const iter = normalizeName(obj[37])(ChannelStore.getMutablePrivateChannels()).values();
    items = [];
    const iter2 = normalizeName(obj[37])(ChannelStore.getMutablePrivateChannels()).values().value()[Symbol.iterator]();
    const nextResult = iter2.next();
    while (iter2 !== undefined) {
      let tmp7 = nextResult;
      if (nextResult.isMultiUserDM()) {
        if (filter(tmp7)) {
          let obj10 = flag(obj[42]);
          let channelName = obj10.computeChannelName(tmp7, UserStore, RelationshipStore);
          let toLocaleLowerCaseResult = channelName.toLocaleLowerCase();
          let obj12 = flag(obj[33]);
          let normalizer2 = flag(obj[33]);
          let stripDiacriticsResult1 = obj12.stripDiacritics(normalizer2.normalize(toLocaleLowerCaseResult));
          let tmp16 = stripDiacriticsResult1;
          let score = getMatchValue(stripDiacriticsResult1, obj, flag);
          items1 = [];
          let recipients = tmp7.recipients;
          for (const item10112 of recipients) {
            let memoizeResultResult = memoizeResult(item10112);
            let tmp21 = memoizeResultResult;
            if (memoizeResultResult.score > score) {
              score = tmp21.score;
            }
            let arr = items1.push(tmp21.names);
            continue;
          }
          let tmp27 = groupDMQueryTokens.length > 1;
          if (tmp27) {
            tmp27 = normalizeName(obj[43])(groupDMQueryTokens, items1);
          }
          if (tmp27) {
            let _Math = Math;
            score = Math.max(score, 8);
          }
          if (score > 0) {
            let obj4 = {
              type: AutocompleterResultTypes.GROUP_DM,
              record: null,
              score: null,
              comparator: null,
              sortable: null,
            };
            obj4.record = tmp7;
            obj4.score = calculateScore(score, boosters[tmp7.id]);
            let obj14 = flag(obj[42]);
            obj4.comparator = obj14.computeChannelName(tmp7, UserStore, RelationshipStore);
            obj4.sortable = tmp16;
            let arr2 = items.push(obj4);
          }
        }
      }
      continue;
    }
    const sorted = items.sort(normalizeName(obj[35]));
    if (items.length > limit) {
      items.length = limit;
    }
    return items;
  },
  queryApplications(limit) {
    let num = limit.limit;
    if (num === undefined) {
      num = 10;
    }
    let flag = limit.fuzzy;
    if (flag === undefined) {
      flag = true;
    }
    let filter = limit.filter;
    if (filter === undefined) {
      filter = NOOP;
    }
    const tmp = createSearchQuery(limit.query);
    items = [];
    for (const item10018 of tmp2) {
      let application = item10018.application;
      let tmp3 = application;
      if (filter(application)) {
        let name = tmp3.name;
        let toLocaleLowerCaseResult = name.toLocaleLowerCase();
        items1 = [tmp];
        let tmp6 = toLocaleLowerCaseResult;
        let tmp12 = getBestScore(
          toLocaleLowerCaseResult,
          items1,
          flag,
          getRecordSearchNames(tmp3, toLocaleLowerCaseResult),
        );
        if (tmp12 > 0) {
          let obj = {
            type: AutocompleterResultTypes.APPLICATION,
            record: null,
            score: null,
            comparator: null,
            sortable: null,
          };
          obj.record = tmp3;
          obj.score = tmp13;
          obj.comparator = tmp3.name;
          obj.sortable = tmp6;
          let arr = items.push(obj);
        }
      }
      continue;
    }
    const sorted = items.sort(autocompleter_sortByMatchScoreDefault);
    if (items.length > num) {
      items.length = num;
    }
    return items;
  },
  queryInAppNavigations(fuzzy) {
    ({ query, limit } = fuzzy);
    if (limit === undefined) {
      limit = 10;
    }
    let flag = fuzzy.fuzzy;
    if (flag === undefined) {
      flag = true;
    }
    const toLocaleLowerCaseResult = query.toLocaleLowerCase();
    const obj = { exactQuery: null, containQuery: null, queryLower: null };
    const regExp = new RegExp("^" + RegexUtilsDefault.escape(toLocaleLowerCaseResult), "i");
    obj.exactQuery = regExp;
    const regExp1 = new RegExp(RegexUtilsDefault.escape(toLocaleLowerCaseResult), "i");
    obj.containQuery = regExp1;
    obj.queryLower = toLocaleLowerCaseResult;
    const obj4 = {};
    const intl = util.intl;
    items = [intl.string(util.t.pWG4ze)];
    obj4[constants.SHOP] = items;
    const intl2 = util.intl;
    items1 = [intl2.string(util.t.ElYQFS), ,];
    const intl3 = util.intl;
    items1[1] = intl3.string(util.t.pWG4ze);
    const intl4 = util.intl;
    items1[2] = intl4.string(util.t.fG3RIg);
    obj4[constants.SHOP_ORBS_TAB] = items1;
    const intl5 = util.intl;
    const items2 = [intl5.string(util.t.ElYQFS), ,];
    const intl6 = util.intl;
    items2[1] = intl6.string(util.t["v/R2aC"]);
    const intl7 = util.intl;
    items2[2] = intl7.string(util.t.qQR4tn);
    obj4[constants.QUEST_ORBS] = items2;
    const intl8 = util.intl;
    const items3 = [intl8.string(util.t.Ipxkog)];
    obj4[constants.NITRO_HOME] = items3;
    const intl9 = util.intl;
    const items4 = [intl9.string(util.t.JALI2K)];
    obj4[constants.QUEST_HOME] = items4;
    const intl10 = util.intl;
    const items5 = [intl10.string(util.t.PHjkRE)];
    const intl11 = util.intl;
    items5[1] = intl11.string(util.t.AKcFUj);
    obj4[constants.APPS_HOME] = items5;
    const intl12 = util.intl;
    const items6 = [intl12.string(util.t["3D5yo/"])];
    obj4[constants.SETTINGS] = items6;
    const items7 = [];
    for (const key10169 in obj4) {
      let tmp25 = constants[key10169];
      let tmp26 = obj4[tmp25];
      if (null == tmp26) {
        continue;
      } else {
        let num = 0;
        let tmp4 = null;
        for (const item10175 of tmp26) {
          let toLocaleLowerCaseResult1 = item10175.toLocaleLowerCase();
          let tmp10 = getMatchValue(toLocaleLowerCaseResult1, obj, flag);
          if (tmp10 > num) {
            num = tmp10;
            tmp4 = toLocaleLowerCaseResult1;
          }
          continue;
        }
        let tmp14 = num > 0;
        if (tmp14) {
          tmp14 = null != tmp4;
        }
        if (!tmp14) {
          continue;
        } else {
          let obj5 = {
            type: AutocompleterResultTypes.IN_APP_NAVIGATION,
            record: hasOwnProperty.fromType(tmp25),
            score: null,
            comparator: null,
            sortable: null,
          };
          obj5.score = calculateScore(num);
          obj5.comparator = tmp4;
          obj5.sortable = tmp4;
          let arr = items7.push(obj5);
          continue;
        }
        continue;
      }
      continue;
    }
    const sorted = items7.sort(autocompleter_sortByMatchScoreDefault);
    if (items7.length > limit) {
      items7.length = limit;
    }
    return items7;
  },
  querySKUs(fuzzy) {
    ({ query, limit } = fuzzy);
    if (limit === undefined) {
      limit = 10;
    }
    let flag = fuzzy.fuzzy;
    if (flag === undefined) {
      flag = true;
    }
    let filter = fuzzy.filter;
    if (filter === undefined) {
      filter = NOOP;
    }
    const toLocaleLowerCaseResult = query.toLocaleLowerCase();
    const obj = { exactQuery: null, containQuery: null, queryLower: null };
    const regExp = new RegExp("^" + RegexUtilsDefault.escape(toLocaleLowerCaseResult), "i");
    obj.exactQuery = regExp;
    const regExp1 = new RegExp(RegexUtilsDefault.escape(toLocaleLowerCaseResult), "i");
    obj.containQuery = regExp1;
    obj.queryLower = toLocaleLowerCaseResult;
    const tmp4Result = applyDefault(SKUStore.getSKUs());
    const iter = applyDefault(SKUStore.getSKUs()).values();
    items = [];
    const iter2 = applyDefault(SKUStore.getSKUs()).values().value()[Symbol.iterator]();
    const nextResult = iter2.next();
    while (iter2 !== undefined) {
      let tmp7 = nextResult;
      if (nextResult.type === constants4.DURABLE_PRIMARY) {
        if (filter(tmp7)) {
          let name = tmp7.name;
          let toLocaleLowerCaseResult1 = name.toLocaleLowerCase();
          let tmp12 = toLocaleLowerCaseResult1;
          let tmp14 = getMatchValue(toLocaleLowerCaseResult1, obj, flag);
          if (tmp14 > 0) {
            let obj4 = {
              type: AutocompleterResultTypes.SKU,
              record: null,
              score: null,
              comparator: null,
              sortable: null,
            };
            obj4.record = tmp7;
            obj4.score = tmp15;
            obj4.comparator = tmp7.name;
            obj4.sortable = tmp12;
            let arr = items.push(obj4);
          }
        }
      }
      continue;
    }
    const sorted = items.sort(autocompleter_sortByMatchScoreDefault);
    if (items.length > limit) {
      items.length = limit;
    }
    return items;
  },
  getRecentlyTalked(channelId1, maxResults) {
    const channel = ChannelStore.getChannel(channelId1);
    if (null != channelId1) {
      if (null != channel) {
        const messages = MessageStore.getMessages(channelId1);
        const reversed = applyDefault(messages.toArray()).reverse();
        const tmp6Result = applyDefault(messages.toArray());
        const mapped = reversed.uniqBy((author) => author.author.id).map((author) => user.getUser(author.author.id));
        const found = mapped.filter((isNonUserBot) => {
          if (null == isNonUserBot) {
            return false;
          } else if (isNonUserBot.isNonUserBot()) {
            return false;
          } else {
            const guildId = channel.getGuildId();
            let tmp3 = null == guildId;
            if (!tmp3) {
              const member = GuildMemberStore.getMember(guildId, isNonUserBot.id);
              let joinedAt;
              if (member != null) {
                joinedAt = member.joinedAt;
              }
              tmp3 = null != joinedAt && !member.isPending;
              const tmp7 = null != joinedAt && !member.isPending;
            }
            return tmp3;
          }
        });
        const mapped1 = found.map((id) => {
          const guildId = channel.getGuildId();
          let member = null;
          if (null != guildId) {
            member = GuildMemberStore.getMember(guildId, id.id);
          }
          const obj = { type: AutocompleterResultTypes.USER, record: id, score: 0, comparator: null };
          let nick;
          if (member != null) {
            nick = member.nick;
          }
          if (nick == null) {
            nick = UserUtilsDefault.getName(id);
          }
          obj.comparator = nick;
          return obj;
        });
        const uniqByResult = reversed.uniqBy((author) => author.author.id);
        mapped1.take(maxResults).value();
        const iter = mapped1.take(maxResults);
      }
      return [];
    }
  },
  queryMentionResults(canMentionEveryone) {
    ({ query, channel } = canMentionEveryone);
    let flag = canMentionEveryone.canMentionEveryone;
    if (flag === undefined) {
      flag = false;
    }
    let flag2 = canMentionEveryone.canMentionHere;
    if (flag2 === undefined) {
      flag2 = true;
    }
    let flag3 = canMentionEveryone.canMentionUsers;
    if (flag3 === undefined) {
      flag3 = true;
    }
    let flag4 = canMentionEveryone.canMentionRoles;
    if (flag4 === undefined) {
      flag4 = true;
    }
    let flag5 = canMentionEveryone.canMentionOtherGlobals;
    if (flag5 === undefined) {
      flag5 = true;
    }
    let flag6 = canMentionEveryone.includeAllGuildUsers;
    if (flag6 === undefined) {
      flag6 = false;
    }
    let flag7 = canMentionEveryone.includeNonMentionableRoles;
    if (flag7 === undefined) {
      flag7 = false;
    }
    let flag8 = canMentionEveryone.checkRecentlyTalkedOnEmptyQuery;
    if (flag8 === undefined) {
      flag8 = true;
    }
    let limit = canMentionEveryone.limit;
    if (limit === undefined) {
      limit = closure_42;
    }
    ({ allowSnowflake, request } = canMentionEveryone);
    if (allowSnowflake === undefined) {
      allowSnowflake = false;
    }
    items = undefined;
    closure_7 = undefined;
    let formatted;
    c9 = undefined;
    let substr;
    let guildId;
    let items4;
    if (flag3) {
      const self = this;
      if (!flag6) {
        const obj = { channelId: channel.id, query, limit, checkRecentlyTalkedOnEmptyQuery: flag8, allowSnowflake };
        let queryChannelUsersResult = self.queryChannelUsers(obj);
        const mapped = queryChannelUsersResult.map((record) => {
          record = record.record;
          return {
            user: record,
            score: record.score,
            comparator: record.comparator,
            nick: GuildMemberStore.getNick(channel.guild_id, record.id),
            status: PresenceStore.getStatus(record.id),
          };
        });
      }
      let obj2 = {
        guildId: channel.guild_id,
        query,
        limit,
        checkRecentlyTalkedOnEmptyQuery: flag8,
        request,
        allowSnowflake,
      };
      queryChannelUsersResult = self.queryGuildUsers(obj2);
    } else {
      items = [];
      closure_7 = items.length;
      formatted = query.toLowerCase();
      let normalizer = channel(flag7[33]);
      let normalizeResult = normalizer.normalize(query.toLocaleLowerCase());
      c9 = normalizeResult;
      items1 = [];
      substr = items1;
      let tmp8 = items1;
      if (closure_7 < limit) {
        tmp8 = items1;
        if (flag4) {
          guildId = channel.getGuildId();
          const guild = GuildStore.getGuild(guildId);
          tmp8 = items1;
          if (null != guild) {
            const tmp37 = flag(tmp5[37]);
            const tmp37Result = flag(tmp5[37])(GuildRoleStore.getSortedRoles(guild.id));
            const valueResult = flag(tmp5[37])(GuildRoleStore.getSortedRoles(guild.id))
              .filter((item) => {
                ({ mentionable, name, id } = item);
                const toLocaleLowerCaseResult = name.toLocaleLowerCase();
                value = weakMap.get(item);
                let name1;
                if (value != null) {
                  name1 = value.name;
                }
                if (name1 === toLocaleLowerCaseResult) {
                  let variants = value.variants;
                } else {
                  const stripDiacriticsResult = StringUtils.stripDiacritics(toLocaleLowerCaseResult);
                  variants = [stripDiacriticsResult];
                  let normalizeResult = stripDiacriticsResult;
                  if (!obj5.test(stripDiacriticsResult)) {
                    const normalizer = StringUtils;
                    normalizeResult = normalizer.normalize(stripDiacriticsResult);
                  }
                  variants[1] = normalizeResult;
                  const obj2 = { name: toLocaleLowerCaseResult, variants };
                  const result = weakMap.set(item, obj2);
                  obj5 = /^[ -~]*$/;
                }
                [tmp7, tmp8] = variants;
                if (!mentionable) {
                  mentionable = flag;
                }
                if (!mentionable) {
                  mentionable = flag7;
                }
                if (mentionable) {
                  let tmp13 = fuzzysearchDefault(formatted, name.toLowerCase()) || fuzzysearchDefault(formatted, tmp7);
                  if (!tmp13) {
                    let tmp14 = tmp8 !== tmp7;
                    if (tmp14) {
                      tmp14 = fuzzysearchDefault(c9, tmp8);
                    }
                    tmp13 = tmp14;
                  }
                  if (!tmp13) {
                    let tmp16 = allowSnowflake;
                    if (allowSnowflake) {
                      tmp16 = formatted === id;
                    }
                    tmp13 = tmp16;
                  }
                  mentionable = tmp13;
                }
                if (mentionable) {
                  mentionable = id !== SnowflakeUtilsDefault.castGuildIdAsEveryoneGuildRoleId(guildId);
                }
                return mentionable;
              })
              .value();
            const iter = flag(tmp5[37])(GuildRoleStore.getSortedRoles(guild.id)).filter((item) => {
              ({ mentionable, name, id } = item);
              const toLocaleLowerCaseResult = name.toLocaleLowerCase();
              value = weakMap.get(item);
              let name1;
              if (value != null) {
                name1 = value.name;
              }
              if (name1 === toLocaleLowerCaseResult) {
                let variants = value.variants;
              } else {
                const stripDiacriticsResult = StringUtils.stripDiacritics(toLocaleLowerCaseResult);
                variants = [stripDiacriticsResult];
                let normalizeResult = stripDiacriticsResult;
                if (!obj5.test(stripDiacriticsResult)) {
                  const normalizer = StringUtils;
                  normalizeResult = normalizer.normalize(stripDiacriticsResult);
                }
                variants[1] = normalizeResult;
                const obj2 = { name: toLocaleLowerCaseResult, variants };
                const result = weakMap.set(item, obj2);
                obj5 = /^[ -~]*$/;
              }
              [tmp7, tmp8] = variants;
              if (!mentionable) {
                mentionable = flag;
              }
              if (!mentionable) {
                mentionable = flag7;
              }
              if (mentionable) {
                let tmp13 = fuzzysearchDefault(formatted, name.toLowerCase()) || fuzzysearchDefault(formatted, tmp7);
                if (!tmp13) {
                  let tmp14 = tmp8 !== tmp7;
                  if (tmp14) {
                    tmp14 = fuzzysearchDefault(c9, tmp8);
                  }
                  tmp13 = tmp14;
                }
                if (!tmp13) {
                  let tmp16 = allowSnowflake;
                  if (allowSnowflake) {
                    tmp16 = formatted === id;
                  }
                  tmp13 = tmp16;
                }
                mentionable = tmp13;
              }
              if (mentionable) {
                mentionable = id !== SnowflakeUtilsDefault.castGuildIdAsEveryoneGuildRoleId(guildId);
              }
              return mentionable;
            });
            let obj3 = { keys: ["name"] };
            const matchSorterResult = channel(tmp5[46]).matchSorter(valueResult, query, obj3);
            const tmp4Result = channel(tmp5[46]);
            let obj4 = { keys: null };
            const items2 = [
              (name) => {
                name = name.name;
                const toLocaleLowerCaseResult = name.toLocaleLowerCase();
                value = weakMap.get(name);
                let name1;
                if (value != null) {
                  name1 = value.name;
                }
                if (name1 === toLocaleLowerCaseResult) {
                  let variants = value.variants;
                } else {
                  const stripDiacriticsResult = channel(flag7[33]).stripDiacritics(toLocaleLowerCaseResult);
                  variants = [stripDiacriticsResult];
                  let normalizeResult = stripDiacriticsResult;
                  if (!obj4.test(stripDiacriticsResult)) {
                    const normalizer = channel(flag7[33]);
                    normalizeResult = normalizer.normalize(stripDiacriticsResult);
                  }
                  variants[1] = normalizeResult;
                  const obj2 = { name: toLocaleLowerCaseResult, variants };
                  const result = weakMap.set(name, obj2);
                  const obj3 = channel(flag7[33]);
                  obj4 = /^[ -~]*$/;
                }
                return variants[1];
              },
            ];
            obj4.keys = items2;
            const matchSorterResult1 = channel(tmp5[46]).matchSorter(valueResult, normalizeResult, obj4);
            const tmp4Result2 = channel(tmp5[46]);
            const items3 = [];
            HermesBuiltin.arraySpread(matchSorterResult1, HermesBuiltin.arraySpread(matchSorterResult, 0));
            const obj8 = flag(tmp5[37]);
            substr = flag(tmp5[37])
              .uniq(items3)
              .slice(0, limit - closure_7);
            closure_7 = closure_7 + substr.length;
            tmp8 = substr;
            const uniqResult = flag(tmp5[37]).uniq(items3);
          }
        }
      }
      items4 = [];
      const isPrivateResult = channel.isPrivate();
      let tmp14 = !isPrivateResult;
      if (!isPrivateResult) {
        tmp14 = flag;
      }
      if (tmp14) {
        tmp14 = flag4;
      }
      if (tmp14) {
        let tmp18Result = closure_7 < limit;
        if (tmp18Result) {
          tmp18Result = flag(tmp5[32])(formatted, MENTION_EVERYONE().test);
          const tmp18 = flag(tmp5[32]);
        }
        if (tmp18Result) {
          items4.push(MENTION_EVERYONE());
          closure_7 = closure_7 + 1;
        }
        if (flag2) {
          flag2 = closure_7 < limit;
        }
        if (flag2) {
          flag2 = flag(tmp5[32])(formatted, MENTION_HERE().test);
          const tmp25 = flag(tmp5[32]);
        }
        if (flag2) {
          items4.push(MENTION_HERE());
          closure_7 = closure_7 + 1;
        }
      }
      function maybePushOtherGlobal(test) {
        let tmp = flag5;
        if (flag5) {
          tmp = null != test;
        }
        if (tmp) {
          let tmp5 = closure_7 < limit;
          if (!tmp5) {
            tmp5 = 0 === formatted.length;
          }
          if (tmp5) {
            tmp5 = fuzzysearchDefault(formatted, test.test);
          }
          if (!tmp5) {
            tmp5 = formatted === test.test;
          }
          if (tmp5) {
            if (closure_7 < limit) {
              let arr = items4;
              items4.push(test);
              closure_7 = closure_7 + 1;
            } else {
              arr = substr;
              if (substr.length <= 0) {
                if (items.length > 0) {
                  items.pop();
                }
              }
            }
            arr.pop();
          }
        }
      }
      const IncludeGameMentionsInAutocomplete = channel(tmp5[47]).IncludeGameMentionsInAutocomplete;
      if (IncludeGameMentionsInAutocomplete.getSetting()) {
        let tmp31;
        if (MENTION_GAME != null) {
          tmp31 = MENTION_GAME();
        }
        maybePushOtherGlobal(tmp31);
      }
      let tmp34;
      if (MENTION_TIMESTAMP != null) {
        tmp34 = MENTION_TIMESTAMP();
      }
      maybePushOtherGlobal(tmp34);
      let obj5 = { users: items, globals: items4, roles: tmp8 };
      return obj5;
    }
  },
  queryGuildMentionResults(canMentionUsers) {
    ({ query, guildId, canMentionEveryone } = canMentionUsers);
    if (canMentionEveryone === undefined) {
      canMentionEveryone = false;
    }
    let flag = canMentionUsers.canMentionUsers;
    if (flag === undefined) {
      flag = true;
    }
    let flag2 = canMentionUsers.canMentionRoles;
    if (flag2 === undefined) {
      flag2 = true;
    }
    let flag3 = canMentionUsers.canMentionNonMentionableRoles;
    if (flag3 === undefined) {
      flag3 = false;
    }
    let formatted;
    let roles;
    if (flag) {
      const self = this;
      let obj = { guildId, query };
      let users = this.queryGuildUsers(obj).map((record) => {
        const obj = {};
        merged = Object.assign(record);
        obj.status = status.getStatus(record.record.id);
        return obj;
      });
      const queryGuildUsersResult = this.queryGuildUsers(obj);
    } else {
      users = [];
    }
    formatted = query.toLowerCase();
    roles = [];
    let sum = length;
    if (users.length < closure_42) {
      sum = length;
      if (flag2) {
        const guild = GuildStore.getGuild(guildId);
        sum = length;
        if (null != guild) {
          const tmp9 = flag3(roles[37]);
          const found = flag3(roles[37])(GuildRoleStore.getSortedRoles(guild.id)).filter((mentionable) => {
            let tmp = mentionable.mentionable || canMentionEveryone || flag3;
            if (tmp) {
              tmp = fuzzysearchDefault(formatted, mentionable.name.toLowerCase());
            }
            if (tmp) {
              tmp = !isEveryoneRole(mentionable);
            }
            return tmp;
          });
          const tmp9Result = flag3(roles[37])(GuildRoleStore.getSortedRoles(guild.id));
          const item = found.take(closure_42 - length).forEach((item) => {
            roles.push(item);
          });
          sum = length + roles.length;
          const takeResult = found.take(closure_42 - length);
        }
      }
    }
    if (canMentionEveryone) {
      canMentionEveryone = flag2;
    }
    const globals = [];
    if (canMentionEveryone) {
      let tmp15Result = sum < closure_42;
      if (tmp15Result) {
        tmp15Result = flag3(roles[32])(formatted, MENTION_EVERYONE().test);
        const tmp15 = flag3(roles[32]);
      }
      let sum1 = sum;
      if (tmp15Result) {
        globals.push(MENTION_EVERYONE());
        sum1 = sum + 1;
      }
      let tmp23Result = sum1 < closure_42;
      if (tmp23Result) {
        tmp23Result = flag3(roles[32])(formatted, MENTION_HERE().test);
        const tmp23 = flag3(roles[32]);
      }
      if (tmp23Result) {
        globals.push(MENTION_HERE());
      }
    }
    return { users, globals, roles };
  },
  queryChoice(fuzzy) {
    ({ query, limit } = fuzzy);
    if (limit === undefined) {
      limit = 10;
    }
    let flag = fuzzy.fuzzy;
    if (flag === undefined) {
      flag = true;
    }
    let regExp1;
    const toLocaleLowerCaseResult = query.toLocaleLowerCase();
    importDefault = toLocaleLowerCaseResult;
    const regExp = new RegExp("^" + require("RegexUtils").escape(toLocaleLowerCaseResult), "i");
    const obj = require("RegexUtils");
    regExp1 = new RegExp(require("RegexUtils").escape(toLocaleLowerCaseResult), "i");
    let obj2 = require("RegexUtils");
    const mapped = require("apply")(fuzzy.choices).map((displayName, originalIndex) => {
      displayName = displayName.displayName;
      const tmp = getMatchValue(
        displayName.toLocaleLowerCase(),
        { exactQuery: regExp, containQuery: regExp1, queryLower },
        flag,
      );
      let tmp2 = null;
      if (tmp > 0) {
        const obj2 = { choice: displayName, score: tmp, originalIndex };
        tmp2 = obj2;
      }
      return tmp2;
    });
    const found = mapped.filter(flag(regExp1[39]).isNotNullish);
    const sortByResult = found.sortBy((score) => -1 * score.score);
    let iter = sortByResult;
    if (null !== limit) {
      iter = sortByResult.take(limit);
    }
    return iter.value();
  },
  queryStaticRouteChannels(arg0) {
    ({ query, guild } = arg0);
    const toLocaleLowerCaseResult = query.toLocaleLowerCase();
    const obj = { exactQuery: null, containQuery: null, queryLower: null };
    const regExp = new RegExp("^" + RegexUtilsDefault.escape(toLocaleLowerCaseResult), "i");
    obj.exactQuery = regExp;
    const regExp1 = new RegExp(RegexUtilsDefault.escape(toLocaleLowerCaseResult), "i");
    obj.containQuery = regExp1;
    obj.queryLower = toLocaleLowerCaseResult;
    let canSeeOnboardingHomeResult = OnboardingHomeUtils.canSeeOnboardingHome(guild.id);
    if (canSeeOnboardingHomeResult) {
      const features = guild.features;
      canSeeOnboardingHomeResult = !features.has(constants3.HUB);
    }
    const features2 = guild.features;
    const hasItem = features2.has(constants3.COMMUNITY);
    let result = useGuildOnboardingAvailable.isGuildOnboardingAvailable(guild);
    if (result) {
      const features3 = guild.features;
      result = features3.has(constants3.COMMUNITY);
    }
    const obj5 = { id: StaticChannelId.SERVER_GUIDE, name: null };
    const intl = util.intl;
    obj5.name = intl.string(util.t.VbpLyU);
    items = [obj5, ,];
    const obj6 = { id: StaticChannelId.CHANNEL_BROWSER, name: null };
    const intl2 = util.intl;
    obj6.name = intl2.string(util.t.et6wav);
    items[1] = obj6;
    const obj7 = { id: StaticChannelId.CUSTOMIZE_COMMUNITY, name: null };
    const intl3 = util.intl;
    obj7.name = intl3.string(util.t.h9mGOP);
    items[2] = obj7;
    items1 = [];
    const iter = items[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp12 = nextResult;
      if (nextResult.id !== StaticChannelId.SERVER_GUIDE) {
        if (tmp12.id !== StaticChannelId.CHANNEL_BROWSER) {
          if (tmp12.id !== StaticChannelId.CUSTOMIZE_COMMUNITY) {
            let name = tmp12.name;
            if (getMatchValue(name.toLocaleLowerCase(), obj, false) > 0) {
              let obj8 = { id: null, name: null, type: null, guild_id: null };
              ({ id: obj9.id, name: obj9.name } = tmp12);
              obj8.type = ChannelTypes.UNKNOWN;
              obj8.guild_id = guild.id;
              let tmp24 = new.target;
              let tmp25 = new.target;
              let tmp27 = new closure_1_19(obj8);
              let arr = items1.push(tmp27);
            }
          }
        }
      }
      continue;
    }
    return items1;
  },
  queryChannelResults(channelTypes) {
    ({ channel, type } = channelTypes);
    if (type === undefined) {
      type = GUILD_SELECTABLE_CHANNELS_KEY;
    }
    channelTypes = channelTypes.channelTypes;
    const obj = { channels: null };
    const obj2 = {
      query: channelTypes.query,
      guildId: channel.getGuildId(),
      limit: "DARK",
      fuzzy: "JSON",
      filter(type) {
        let hasItem = null == channelTypes;
        if (!hasItem) {
          hasItem = channelTypes.includes(type.type);
        }
        return hasItem;
      },
      type,
      allowEmptyQueries: "Lithuanian",
    };
    obj.channels = this.queryChannels(obj2).map((record) => record.record);
    return obj;
  },
  queryApplicationCommandChannelResults(limit) {
    const self = this;
    ({ channel, channelTypes } = limit);
    limit = limit.limit;
    if (limit === undefined) {
      limit = closure_1_42;
    }
    if (null == channel.guild_id) {
      items = [];
      if (tmp12) {
        items.push(channel);
      }
      const obj2 = { channels: items };
      return obj2;
    } else {
      items1 = [];
      for (const item10012 of items) {
        let obj = {
          query: tmp,
          guildId: channel.guild_id,
          limit,
          fuzzy: true,
          filter(type) {
            let hasItem = null == channelTypes;
            if (!hasItem) {
              hasItem = channelTypes.includes(type.type);
            }
            return hasItem;
          },
          type: item10012,
          allowEmptyQueries: true,
          requireVocalConnectAccess: false,
          allowSnowflake: tmp2,
        };
        items1 = items1.concat(self.queryChannels(obj));
        continue;
      }
      const found = items1.filter((record) => "null" !== record.record.id);
      let sorted = found.sort(compareChannelsByScoreAndPositionDefault);
      let tmp8 = null != limit;
      if (tmp8) {
        tmp8 = sorted.length > limit;
      }
      if (tmp8) {
        sorted = sorted.slice(0, limit);
      }
      const obj3 = { channels: sorted.map((record) => record.record) };
      return obj3;
    }
  },
  queryChoiceResults(query) {
    const obj = {
      choices: this.queryChoice({ query: query.query, choices: query.choices, limit: null }).map(
        (choice) => choice.choice,
      ),
    };
    return obj;
  },
  queryEmojiResults(matchComparator) {
    let maxCount = matchComparator.maxCount;
    ({ query, channel, intention } = matchComparator);
    if (maxCount === undefined) {
      maxCount = closure_1_42;
    }
    const FrecencyUserSettingsActionCreators = UserSettingsProtoActionCreators.FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
    return {
      emojis: EmojiStore.searchWithoutFetchingLatest({
        channel,
        query,
        count: maxCount,
        intention,
        matchComparator: matchComparator.matchComparator,
      }),
    };
  },
  queryStickers(items, arg1) {
    let flag = arg1;
    if (arg1 === undefined) {
      flag = true;
    }
    let tmp = items1;
    if (items1 === undefined) {
      items = [null, NOOP];
      tmp = items;
    }
    [importDefault] = tmp;
    closure_6 = undefined;
    dependencyMap = UserStore.getCurrentUser();
    new Set();
    items1 = [];
    closure_5 = items1;
    const FrecencyUserSettingsActionCreators = flag(5231).FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
    function _loop2() {
      if ("" === closure_6) {
        return 1;
      } else {
        const toLocaleLowerCaseResult = closure_6.toLocaleLowerCase();
        const stripDiacriticsResult = toLocaleLowerCaseResult(2162).stripDiacritics(toLocaleLowerCaseResult);
        const _RegExp = RegExp;
        let obj2 = toLocaleLowerCaseResult(2162);
        const _HermesInternal = HermesInternal;
        const regExp = new RegExp("^" + nextResult(5973).escape(stripDiacriticsResult), "i");
        const _RegExp2 = RegExp;
        const obj3 = nextResult(5973);
        const _HermesInternal2 = HermesInternal;
        const regExp1 = new RegExp("" + nextResult(5973).escape(stripDiacriticsResult), "i");
        const stickerMetadataArrays = StickersStore.getStickerMetadataArrays();
        let item = stickerMetadataArrays.forEach((arr) => {
          const item = arr.forEach((item, index) => {
            let num = 0;
            let tmp = null;
            const stickerById = StickersStore.getStickerById(index);
            if (null != stickerById) {
              if (regExp1(stickerById, obj2.getStickerSendability(stickerById, dependencyMap, regExp))) {
                const iter = item[Symbol.iterator]();
                const iter2 = iter.next();
                while (iter !== undefined) {
                  let type = iter2.type;
                  let tmp7 = type;
                  value = iter2.value;
                  let tmp9 = getPriorityForStickerMetadataType(type);
                  let num4 = 0;
                  if (toLocaleLowerCaseResult) {
                    if (value === closure_1_0) {
                      num4 = closure_3_46 * tmp9;
                    } else if (regex.test(value)) {
                      num4 = 7 * tmp9;
                    } else {
                      let tmp18 = tmp7 !== flag(6327).StickerMetadataTypes.GUILD_NAME;
                      if (tmp18) {
                        tmp18 = tmp7 !== flag(6327).StickerMetadataTypes.PACK_NAME;
                      }
                      if (tmp18) {
                        tmp18 = tmp7 !== flag(6327).StickerMetadataTypes.STICKER_NAME;
                      }
                      if (!tmp18) {
                        tmp18 = !regex2.test(value);
                      }
                      if (!tmp18) {
                        num4 = 5 * tmp9;
                      }
                    }
                  } else if (value === closure_1_0) {
                    num4 = closure_3_46 * tmp9;
                    tmp = value;
                  }
                  if (num4 > num) {
                    num = num4;
                    tmp = value;
                  }
                  continue;
                }
                const stickerFrecencyWithoutFetchingLatest =
                  StickersPersistedStore.stickerFrecencyWithoutFetchingLatest;
                const score = stickerFrecencyWithoutFetchingLatest.getScore(index);
                if (null != score) {
                  num = num * (score / 100);
                }
                let tmp37 = num > 0;
                if (tmp37) {
                  tmp37 = null != tmp;
                }
                if (tmp37) {
                  tmp37 = !set.has(stickerById.id);
                }
                if (tmp37) {
                  set.add(stickerById.id);
                  const obj = { sticker: stickerById, comparator: tmp, score: num };
                  closure_2_5.push(obj);
                }
              }
              obj2 = flag(11857);
            }
          });
        });
        const obj4 = nextResult(5973);
      }
    }
    let iter2 = items[Symbol.iterator]();
    while (iter2 !== undefined) {
      closure_6 = iter2.next();
      let _loop2Result = _loop2();
      continue;
    }
    let obj = applyDefault(items1);
    let valueResult = applyDefault(items1)
      .sortBy((score) => -1 * score.score)
      .value();
    closure_5 = valueResult;
    if (0 === valueResult.length) {
      closure_5 = closure_49;
      valueResult = closure_49;
    }
    return valueResult;
  },
  querySoundmoji(arg0, channel) {
    _require = channel;
    const currentUser = UserStore.getCurrentUser();
    const isFetchingResult = SoundboardStore.isFetching();
    let tmp3 = !isFetchingResult;
    if (!isFetchingResult) {
      tmp3 = !SoundboardStore.hasFetchedAllSounds();
    }
    if (tmp3) {
      const result = require("SoundboardActionCreators").maybeFetchSoundboardSounds();
      const obj2 = require("SoundboardActionCreators");
    }
    const FrecencyUserSettingsActionCreators =
      require("UserSettingsProtoActionCreators").FrecencyUserSettingsActionCreators;
    const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
    const sounds = SoundboardStore.getSounds();
    const reduced = Array.from(sounds.values()).reduce((acc, arr) => {
      const item = arr.forEach((item) => {
        let guild_id;
        if (acc != null) {
          guild_id = acc.guild_id;
        }
        let id;
        if (acc != null) {
          id = acc.id;
        }
        if (tmp(item, guild_id, id)) {
          acc.push(item);
        }
        tmp = isSoundValidDefault;
      });
      return acc;
    }, []);
    const arr = Array.from(sounds.values());
    return require("searchSounds").searchSounds(arg0, reduced, currentUser, channel);
  },
  matchSentinel(arg0, arg1, gesture) {
    const isMatch = re48.test(arg1);
    let tmp2 = !isMatch;
    if (!isMatch) {
      tmp2 = arg0 === gesture;
    }
    return tmp2;
  },
  hasSameRoleAsUsername(getGuildId, user) {
    if (user.hasUniqueUsername()) {
      let guild = GuildStore.getGuild(getGuildId.getGuildId());
      if (null != guild) {
        let sortedRoles = GuildRoleStore.getSortedRoles(guild.id);
      } else {
        sortedRoles = [];
      }
      guild = sortedRoles[Symbol.iterator]();
    } else {
      return false;
    }
  },
  queryMemberList,
};
export const WHITESPACE_REGEX = tmp7;
export { calculateScore };
export function getGameProfileMatchTier(name, arg1, index) {
  const toLocaleLowerCaseResult = name.toLocaleLowerCase();
  if (toLocaleLowerCaseResult === arg1) {
    let num2 = c46;
  } else {
    num2 = 7;
    if (!toLocaleLowerCaseResult.startsWith(arg1)) {
      const _Math = Math;
      num2 = Math.max(1, 7 - index);
    }
  }
  return num2;
}
export function getBoosterMap(USER) {
  return merged.get(USER);
}
export const COMMAND_SUPPORTED_CHANNEL_TYPE_KEYS = items;
