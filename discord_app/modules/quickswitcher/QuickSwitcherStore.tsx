// discord_app/modules/quickswitcher/QuickSwitcherStore.tsx
import applyDefault from "../../../_runtime/00012_apply.js";
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import Storage2 from "../../../discord_common/js/packages/storage/Storage.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import SidebarActionTypes from "../sidebar/SidebarActionTypes.tsx";
import sortByMatchScore from "../autocompleter/index.tsx";
import createAutocompleterResultForChannelIdDefault from "../autocompleter/createAutocompleterResultForChannelId.tsx";
import ReadStateUtils from "../read_states/ReadStateUtils.tsx";
import ConjurePagesStore from "../conjure/pages/ConjurePagesStore.tsx";
import ConjureProjectStore from "../conjure/projects/ConjureProjectStore.tsx";
import GameAutocompleteStore from "../games/autocomplete/GameAutocompleteStore.tsx";
import ActiveJoinedThreadsStore from "../threads/ActiveJoinedThreadsStore.tsx";
import ThemeStore from "../user_settings/ThemeStore.tsx";
import AuthenticationStore from "../../stores/AuthenticationStore.tsx";
import ChannelSectionStore from "../../stores/ChannelSectionStore.tsx";
import ChannelStore from "../../stores/ChannelStore.tsx";
import DraftStore from "../../stores/DraftStore.tsx";
import GuildChannelStore from "../../stores/GuildChannelStore.tsx";
import GuildMemberStore from "../../stores/GuildMemberStore.tsx";
import GuildStore from "../../stores/GuildStore.tsx";
import PermissionStore from "../../stores/PermissionStore.tsx";
import ReadStateStore from "../../stores/ReadStateStore.tsx";
import SelectedChannelStore from "../../stores/SelectedChannelStore.tsx";
import SelectedGuildStore from "../../stores/SelectedGuildStore.tsx";
import UserGuildSettingsStore from "../../stores/UserGuildSettingsStore.tsx";

const sortByMatchScoreDefault = sortByMatchScore;

require = fn;
function handleConnectionOpen() {
  let tmp = GuildStore.getGuildCount() >= 3;
  if (!tmp) {
    tmp = applyDefault.size(ChannelStore.getMutablePrivateChannels()) >= 20;
  }
  closure_29 = tmp;
  closure_34 = [];
}
function generateResultFromId(id) {
  const tmp2 = createAutocompleterResultForChannelIdDefault(id);
  if (null == tmp2) {
    return null;
  } else {
    if (tmp3) {
      if (tmp2.type !== sortByMatchScore.AutocompleterResultTypes.USER) {
        return null;
      }
    } else if (null != queryMode) {
      if (queryMode !== tmp2.type) {
        return null;
      }
    }
    return tmp2;
  }
}
function generateInitialResults() {
  const guildId = SelectedGuildStore.getGuildId();
  const channelId1 = SelectedChannelStore.getChannelId();
  if (channelId1(set[19]).AutocompleterResultTypes.USER_GLOBAL !== queryMode) {
    if (tmp4(tmp5[19]).AutocompleterResultTypes.USER !== queryMode) {
      if (tmp4(tmp5[19]).AutocompleterResultTypes.APPLICATION === queryMode) {
        return require("AutocompleteUtils").queryApplications({ query: "", limit: 100, fuzzy: true });
      } else if (tmp4(tmp5[19]).AutocompleterResultTypes.GAME_PROFILE === queryMode) {
        return [];
      } else if (tmp4(tmp5[19]).AutocompleterResultTypes.GUILD === queryMode) {
        return require("AutocompleteUtils").queryGuilds({ query: "", limit: 100, fuzzy: true });
      } else if (tmp4(tmp5[19]).AutocompleterResultTypes.TEXT_CHANNEL === queryMode) {
        const obj4 = {
          query: "",
          guildId: SelectedGuildStore.getGuildId(),
          limit: 100,
          fuzzy: true,
          allowEmptyQueries: true,
        };
        return require("AutocompleteUtils").queryChannels(obj4);
      } else if (tmp4(tmp5[19]).AutocompleterResultTypes.VOICE_CHANNEL === queryMode) {
        const obj5 = {
          query: "",
          guildId: SelectedGuildStore.getGuildId(),
          limit: 100,
          fuzzy: true,
          filter() {
            return true;
          },
          type: GUILD_VOCAL_CHANNELS_KEY,
          allowEmptyQueries: true,
        };
        return require("AutocompleteUtils").queryChannels(obj5);
      } else {
        const _Set = Set;
        set = new Set();
        const shownProjectId = ConjurePagesStore.getShownProjectId();
        let channelId2 = null;
        if (null == shownProjectId) {
          channelId2 = SelectedChannelStore.getChannelId();
        }
        let currentSidebarChannelId = null;
        if (null != channelId2) {
          currentSidebarChannelId = ChannelSectionStore.getCurrentSidebarChannelId(channelId2);
        }
        items = [];
        let num4 = 0;
        if (0 < found1.length) {
          while (true) {
            let concat = found1[num4];
            if ("conjure_project" === concat.type) {
              if (concat.id !== shownProjectId) {
                let obj3 = channelId1(set[23]);
                let autocompleterResultForConjureProjectId = obj3.createAutocompleterResultForConjureProjectId(
                  concat.id,
                );
              }
              if (null != autocompleterResultForConjureProjectId) {
                let arr = items.push(autocompleterResultForConjureProjectId);
                if (set.size < 3) {
                  break;
                }
              }
            } else if (concat.id !== channelId2) {
              if (concat.id !== currentSidebarChannelId) {
                let tmp49 = generateResultFromId(concat.id);
                autocompleterResultForConjureProjectId = tmp49;
                if (null != tmp49) {
                  if (tmp49.type === channelId1(set[19]).AutocompleterResultTypes.TEXT_CHANNEL) {
                    autocompleterResultForConjureProjectId = tmp49;
                  } else {
                    autocompleterResultForConjureProjectId = tmp49;
                  }
                }
              }
            }
            num4 = num4 + 1;
          }
          if ("conjure_project" === concat.type) {
            const _HermesInternal = HermesInternal;
            concat = HermesInternal.concat;
            let id = concat(concat.id);
          } else {
            id = concat.id;
          }
          set.add(id);
        }
        const items1 = [];
        const arr3 = (function getDrafts(arg0) {
          closure_0 = arg0;
          items = [];
          recentlyEditedDrafts = recentlyEditedDrafts.getRecentlyEditedDrafts(ChannelMessage.ChannelMessage);
          const item = recentlyEditedDrafts.forEach((channelId) => {
            channelId = channelId.channelId;
            if (!closure_0(channelId)) {
              const tmp3 = items(set[21])(channelId);
              let tmp5 = null;
              if (null != tmp3) {
                if (tmp8) {
                  tmp5 = tmp3;
                  if (tmp3.type !== channelId1(set[19]).AutocompleterResultTypes.USER) {
                    tmp5 = null;
                  }
                } else {
                  tmp5 = tmp3;
                  if (null != queryMode) {
                    tmp5 = tmp3;
                    if (queryMode !== tmp3.type) {
                      tmp5 = null;
                    }
                  }
                }
                tmp8 =
                  queryMode === channelId1(set[19]).AutocompleterResultTypes.USER ||
                  queryMode === channelId1(set[19]).AutocompleterResultTypes.USER_GLOBAL;
              }
              if (null != tmp5) {
                const obj = { record: tmp5, channelId };
                items.push(obj);
              }
            }
          });
          return items;
        })((arg0) => {
          let hasItem = arg0 === channelId1;
          if (!hasItem) {
            hasItem = set.has(arg0);
          }
          return hasItem;
        });
        if (arr3.length > 0) {
          const intl2 = channelId1(set[24]).intl;
          items1.push(channelId1(set[19]).createHeaderResult(intl2.string(channelId1(set[24]).t["4B63jZ"])));
          for (const item10071 of arr3) {
            let addResult1 = set.add(item10071.channelId);
            let arr4 = items1.push(item10071.record);
            continue;
          }
          const obj14 = channelId1(set[19]);
        }
        const mentionChannelIds = ReadStateStore.getMentionChannelIds();
        found = mentionChannelIds.filter((item) => {
          let tmp = item !== channelId1;
          if (tmp) {
            tmp = !set.has(item);
          }
          return tmp;
        });
        const items2 = [];
        let diff = found.length - 1;
        if (0 <= diff) {
          do {
            let tmp25 = found[diff];
            if (null != tmp25) {
              let tmp28 = generateResultFromId(tmp25);
              if (null != tmp28) {
                let obj7 = { channelId: tmp25, result: tmp28 };
                let arr5 = items2.push(obj7);
              }
            }
            diff = diff - 1;
          } while (0 <= diff);
        }
        if (items2.length > 0) {
          const intl3 = channelId1(set[24]).intl;
          items1.push(channelId1(set[19]).createHeaderResult(intl3.string(channelId1(set[24]).t["61Df13"])));
          for (const item10098 of items2) {
            ({ result, channelId } = item10098);
            let addResult2 = set.add(result.record.id);
            let addResult3 = set.add(channelId);
            let arr7 = items1.push(result);
            continue;
          }
          const obj15 = channelId1(set[19]);
        }
        let combined = items1;
        if (null != guildId) {
          const selectableChannelIds = GuildChannelStore.getSelectableChannelIds(guildId);
          found1 = selectableChannelIds.filter((item) => {
            const channel = ChannelStore.getChannel(item);
            let hasItem = null == channel;
            if (!hasItem) {
              hasItem = item === channelId1;
            }
            if (!hasItem) {
              hasItem = set.has(item);
            }
            if (!hasItem) {
              hasItem = UserGuildSettingsStore.isChannelMuted(channel.guild_id, item);
            }
            if (!hasItem) {
              let isChannelMutedResult = null != channel.parent_id;
              if (isChannelMutedResult) {
                isChannelMutedResult = UserGuildSettingsStore.isChannelMuted(channel.guild_id, channel.parent_id);
              }
              hasItem = isChannelMutedResult;
            }
            let hasImportantUnread = !hasItem;
            if (!hasItem) {
              hasImportantUnread = ReadStateUtils.getHasImportantUnread(channel);
            }
            return hasImportantUnread;
          });
          const mapped = found1.map((item) => {
            const tmp2 = closure_1(set[21])(item);
            let tmp3 = null;
            if (null != tmp2) {
              if (tmp6) {
                tmp3 = tmp2;
                if (tmp2.type !== channelId1(set[19]).AutocompleterResultTypes.USER) {
                  tmp3 = null;
                }
              } else {
                tmp3 = tmp2;
                if (null != queryMode) {
                  tmp3 = tmp2;
                  if (queryMode !== tmp2.type) {
                    tmp3 = null;
                  }
                }
              }
              tmp6 =
                queryMode === channelId1(set[19]).AutocompleterResultTypes.USER ||
                queryMode === channelId1(set[19]).AutocompleterResultTypes.USER_GLOBAL;
            }
            return tmp3;
          });
          const found2 = mapped.filter(channelId1(set[26]).isNotNullish);
          const _Object = Object;
          const values = Object.values(ActiveJoinedThreadsStore.getActiveJoinedUnreadThreadsForGuild(guildId));
          let item = values.forEach((item) => {
            for (const key10004 in arg0) {
              let tmp14 = createAutocompleterResultForChannelIdDefault(key10004);
              let tmp5 = null;
              if (null != tmp14) {
                let tmp3 = queryMode === sortByMatchScore.AutocompleterResultTypes.USER;
                if (!tmp3) {
                  tmp3 = queryMode === sortByMatchScore.AutocompleterResultTypes.USER_GLOBAL;
                }
                if (tmp3) {
                  tmp5 = tmp14;
                  if (tmp14.type !== sortByMatchScore.AutocompleterResultTypes.USER) {
                    tmp5 = null;
                  }
                } else {
                  tmp5 = tmp14;
                  if (null != queryMode) {
                    tmp5 = tmp14;
                    if (queryMode !== tmp14.type) {
                      tmp5 = null;
                    }
                  }
                }
              }
              let hasItem = null == tmp5;
              if (!hasItem) {
                hasItem = set.has(tmp5.record.id);
              }
              if (hasItem) {
                continue;
              } else {
                let arr = found2.push(tmp5);
                continue;
              }
              continue;
            }
          });
          combined = items1;
          if (found2.length > 0) {
            const intl = tmp61(tmp62[24]).intl;
            items1.push(tmp61(tmp62[19]).createHeaderResult(intl.string(tmp61(tmp62[24]).t.ieCAhD)));
            combined = items1.concat(found2);
            const tmp61Result = tmp61(tmp62[19]);
          }
        }
        let num5 = 7;
        if (combined.length > 0) {
          num5 = 3;
        }
        if (items.length > num5) {
          items.splice(num5);
        }
        let tmp36 = combined;
        if (items.length > 0) {
          const intl4 = channelId1(set[24]).intl;
          const items3 = [channelId1(set[19]).createHeaderResult(intl4.string(channelId1(set[24]).t["80lOZ1"]))];
          HermesBuiltin.arraySpread(items, 1);
          const items4 = [];
          HermesBuiltin.arraySpread(combined, HermesBuiltin.arraySpread(items3, 0));
          tmp36 = items4;
          const obj16 = channelId1(set[19]);
        }
        return tmp36;
      }
    }
  }
  importDefault = AuthenticationStore.getId();
  const recentlyTalked = require("AutocompleteUtils").getRecentlyTalked(channelId1, 100);
  return recentlyTalked.filter((record) => record.record.id !== closure_1);
}
function handleQuickSwitcherShow(type) {
  ({ query, queryMode } = type);
  let tmp = "QUICKSWITCHER_SHOW" === type.type;
  if (tmp) {
    tmp = true === type.isTabPicker;
  }
  c37 = tmp;
  const trimmed = query.trim();
  const guildId = SelectedGuildStore.getGuildId();
  items = ["user:" + AuthenticationStore.getId()];
  set = new Set(items);
  if (null != guildId) {
    const _HermesInternal = HermesInternal;
    set.add("guild:" + guildId);
  }
  let tmp142 = _null;
  if (_null == null) {
    const items1 = [
      sortByMatchScore.AutocompleterResultTypes.USER,
      sortByMatchScore.AutocompleterResultTypes.GROUP_DM,
      sortByMatchScore.AutocompleterResultTypes.TEXT_CHANNEL,
      sortByMatchScore.AutocompleterResultTypes.GUILD,
      sortByMatchScore.AutocompleterResultTypes.APPLICATION,
      sortByMatchScore.AutocompleterResultTypes.GAME_PROFILE,
      sortByMatchScore.AutocompleterResultTypes.LINK,
      sortByMatchScore.AutocompleterResultTypes.IN_APP_NAVIGATION,
    ];
    let num = 5;
    if (null != queryMode) {
      num = 100;
    }
    const obj = { frecencyBoosters: true, blacklist: set, allowSnowflake: true };
    tmp142 = new sortByMatchScoreDefault(handleUserSearchUpdate, items1, num, obj, 100);
  }
  _null = tmp142;
  c32 = null;
  c33 = trimmed.length;
  _null.search(trimmed);
}
function handleConjureProjectRemoved(projectId) {
  projectId = projectId.projectId;
  found1 = found1.filter((type) => {
    let tmp = "conjure_project" === type.type;
    if (tmp) {
      tmp = type.id === projectId;
    }
    return !tmp;
  });
  if (null != c3) {
    const _queueMicrotask = queueMicrotask;
    queueMicrotask(() => {
      if (null != _null) {
        _null.search(_null.query);
      }
    });
  }
  if (found1.length === found1.length) {
    return false;
  }
}
function handleConjureProjectsUpdated() {
  if (null != c3) {
    const _queueMicrotask = queueMicrotask;
    queueMicrotask(() => {
      if (null != _null) {
        _null.search(_null.query);
      }
    });
  }
  return false;
}
function handleUserSearchUpdate(arr, str) {
  str = str.trim();
  if ("" === str.trim()) {
    arr = generateInitialResults();
  }
  let flag = false;
  if (arr.length === length.length) {
    let num2 = 0;
    flag = true;
    if (0 < arr.length) {
      flag = false;
      while (arr[num2].record.id === tmp2[num2].record.id) {
        flag = false;
        if (tmp3.type !== tmp4.type) {
          break;
        } else {
          let sum = num2 + 1;
          num2 = sum;
          flag = true;
          if (sum >= arr.length) {
            break;
          }
        }
      }
    }
  }
  if (!flag) {
    let DOWN = require;
    if (sortByMatchScore.AutocompleterResultTypes.USER_GLOBAL !== queryMode) {
      if (DOWN(9226).AutocompleterResultTypes.USER !== queryMode) {
        if (DOWN(9226).AutocompleterResultTypes.TEXT_CHANNEL === queryMode) {
          const intl5 = DOWN(1114).intl;
          arr.unshift(DOWN(9226).createHeaderResult(intl5.string(DOWN(1114).t.W26k4V)));
          items = arr;
          const DOWNResult = DOWN(9226);
        } else if (DOWN(9226).AutocompleterResultTypes.VOICE_CHANNEL === queryMode) {
          const intl4 = DOWN(1114).intl;
          arr.unshift(DOWN(9226).createHeaderResult(intl4.string(DOWN(1114).t.zUoI5C)));
          items = arr;
          const DOWNResult1 = DOWN(9226);
        } else if (DOWN(9226).AutocompleterResultTypes.GUILD === queryMode) {
          const intl3 = DOWN(1114).intl;
          arr.unshift(DOWN(9226).createHeaderResult(intl3.string(DOWN(1114).t.olADPs)));
          items = arr;
          const DOWNResult2 = DOWN(9226);
        } else if (DOWN(9226).AutocompleterResultTypes.APPLICATION === queryMode) {
          const intl2 = DOWN(1114).intl;
          arr.unshift(DOWN(9226).createHeaderResult(intl2.string(DOWN(1114).t.VwK1ld)));
          items = arr;
          const DOWNResult3 = DOWN(9226);
        } else if (DOWN(9226).AutocompleterResultTypes.GAME_PROFILE === queryMode) {
          const intl = DOWN(1114).intl;
          arr.unshift(DOWN(9226).createHeaderResult(intl.string(DOWN(1114).t.gEp2SG)));
          items = arr;
          const DOWNResult4 = DOWN(9226);
        } else {
          found = arr.filter((type) => type.type === sortByMatchScore.AutocompleterResultTypes.GAME_PROFILE);
          const substr = found.slice(0, 3);
          items = [];
          HermesBuiltin.arraySpread(
            substr,
            HermesBuiltin.arraySpread(
              arr.filter((type) => type.type !== sortByMatchScore.AutocompleterResultTypes.GAME_PROFILE),
              0,
            ),
          );
          arr = items;
        }
        if (str !== c32) {
          c32 = str;
          const _Math = Math;
          c33 = Math.max(str.length, c33);
          str = DOWN(9226).findNextSelectedResult;
          DOWN = DOWN(9226).FindResultDirections.DOWN;
          selectedIndex = str(DOWN, -1, arr);
          const DOWNResult5 = DOWN(9226);
        } else {
          let tmp31 = null != tmp29;
          if (tmp31) {
            tmp31 = tmp29.type === DOWN(9226).AutocompleterResultTypes.HEADER;
          }
          if (tmp31) {
            selectedIndex = DOWN(9226).findNextSelectedResult(DOWN(9226).FindResultDirections.DOWN, selectedIndex, arr);
            const DOWNResult6 = DOWN(9226);
          }
        }
        quickSwitcherStoreClass.emitChange();
      }
    }
    let guild = null;
    if (queryMode !== DOWN(9226).AutocompleterResultTypes.USER_GLOBAL) {
      guild = GuildStore.getGuild(SelectedGuildStore.getGuildId());
    }
    if (null != guild) {
      const intl7 = DOWN(1114).intl;
      const obj = { name: null };
      guild = guild.name;
      obj.name = guild;
      let formatToPlainStringResult = intl7.formatToPlainString(DOWN(1114).t.FREzQs, obj);
    } else {
      const intl6 = DOWN(1114).intl;
      formatToPlainStringResult = intl6.string(DOWN(1114).t.XFYW1o);
    }
    arr.unshift(DOWN(9226).createHeaderResult(formatToPlainStringResult));
    const DOWNResult7 = DOWN(9226);
    length = arr;
  }
}
function handleQuickSwitcherHide() {
  c37 = false;
  c32 = null;
  c33 = 0;
  closure_34 = [];
  if (null != _null) {
    _null.destroy();
    _null = null;
  }
}
function handleGameAutocompleteSettled() {
  if (null == _null) {
    return false;
  } else {
    _null.refreshGameProfiles();
  }
}
const DraftType = fn(8450).DraftType;
const GUILD_VOCAL_CHANNELS_KEY = fn(5329).GUILD_VOCAL_CHANNELS_KEY;
const Constants = fn(1071);
({ CHANNEL_NOTICE_SHOW_DELAY: closure_23, Permissions: closure_24 } = Constants);
const isStaticChannelRoute = fn(5256).isStaticChannelRoute;
const seenQSTutorial = "seenQSTutorial";
let selectedIndex = 0;
let c28 = false;
let closure_29 = false;
const queryMode = null;
let results = [];
let c32 = null;
let c33 = 0;
let found = [];
let found1 = [];
let c37 = false;
let c38 = null;
const PersistedStore = initializeDefault.PersistedStore;
class QuickSwitcherStoreClass extends PersistedStore {}
const prototype = QuickSwitcherStoreClass.prototype;
prototype["initialize"] = function initialize(channelHistory) {
  this.waitFor(
    ActiveJoinedThreadsStore,
    AuthenticationStore,
    ChannelSectionStore,
    ChannelStore,
    ConjurePagesStore,
    ConjureProjectStore,
    DraftStore,
    GameAutocompleteStore,
    GuildChannelStore,
    GuildMemberStore,
    GuildStore,
    PermissionStore,
    ReadStateStore,
    SelectedChannelStore,
    SelectedGuildStore,
    ThemeStore,
    UserGuildSettingsStore,
  );
  items = [ThemeStore];
  this.syncWith(items, () => true);
  const Storage = Storage2.Storage;
  c28 = Storage.get(seenQSTutorial) || false;
  channelHistory = undefined;
  if (channelHistory != null) {
    channelHistory = channelHistory.channelHistory;
  }
  if (channelHistory == null) {
    channelHistory = [];
  }
  found = channelHistory;
  let recentHistory;
  if (channelHistory != null) {
    recentHistory = channelHistory.recentHistory;
  }
  if (recentHistory == null) {
    recentHistory = found.map((id) => ({ type: "channel", id }));
  }
  found1 = recentHistory;
};
prototype["getState"] = function getState() {
  return { channelHistory: found, recentHistory: found1 };
};
prototype["isOpen"] = function isOpen() {
  return null != c3;
};
prototype["isTabPicker"] = function isTabPicker() {
  return null != c3 && c37;
};
prototype["getResultTotals"] = function getResultTotals(GROUP_DM) {
  if (null == _null) {
    return 0;
  } else if (null == GROUP_DM) {
    results = _null.results;
    let reduced = results.reduce((acc, type) => {
      let sum = acc;
      if (type.type !== GROUP_DM(dependencyMap[19]).AutocompleterResultTypes.HEADER) {
        sum = acc + 1;
      }
      return sum;
    }, 0);
  } else {
    const results1 = _null.results;
    reduced = results1.reduce((acc, type) => {
      let sum = acc;
      if (type.type === closure_0) {
        sum = acc + 1;
      }
      return sum;
    }, 0);
  }
};
prototype["channelNoticePredicate"] = function channelNoticePredicate(arg0, arg1) {
  let tmp = closure_29;
  if (closure_29) {
    tmp = Date.now() - arg1 >= dependencyMap;
  }
  return tmp;
};
prototype["getFrequentGuilds"] = function getFrequentGuilds() {
  let queryGuildsResult = null;
  if (null != _null) {
    queryGuildsResult = _null.queryGuilds("", 100);
  }
  return queryGuildsResult;
};
prototype["getFrequentGuildsLength"] = function getFrequentGuildsLength() {
  let num = 0;
  if (null != _null) {
    num = _null.queryGuilds("", 100).length;
  }
  return num;
};
prototype["getChannelHistory"] = function getChannelHistory() {
  return found;
};
prototype["getProps"] = function getProps() {
  const obj = {
    theme: ThemeStore.theme,
    query: null,
    queryMode: null,
    results: null,
    selectedIndex: null,
    seenTutorial: null,
    maxQueryLength: null,
  };
  let str = "";
  if (null != _null) {
    str = _null.query;
  }
  obj.query = str;
  obj.queryMode = queryMode;
  obj.results = results;
  obj.selectedIndex = selectedIndex;
  obj.seenTutorial = seenTutorial;
  obj.maxQueryLength = maxQueryLength;
  return obj;
};
QuickSwitcherStoreClass.displayName = "QuickSwitcherStore";
QuickSwitcherStoreClass.persistKey = "QuickSwitcherStore";
let items = [
  (channelHistory) => {
    channelHistory = undefined;
    if (channelHistory != null) {
      channelHistory = channelHistory.channelHistory;
    }
    if (channelHistory == null) {
      channelHistory = [];
    }
    const obj = { channelHistory, recentHistory: null };
    let recentHistory;
    if (channelHistory != null) {
      recentHistory = channelHistory.recentHistory;
    }
    if (recentHistory == null) {
      recentHistory = channelHistory.map((id) => ({ type: "channel", id }));
    }
    obj.recentHistory = recentHistory;
    return obj;
  },
];
QuickSwitcherStoreClass.migrations = items;
const quickSwitcherStoreClass = new QuickSwitcherStoreClass(DispatcherDefault, {
  CONNECTION_OPEN: handleConnectionOpen,
  CONNECTION_OPEN_SUPPLEMENTAL: handleConnectionOpen,
  QUICKSWITCHER_SHOW: handleQuickSwitcherShow,
  SHOW_ACTION_SHEET_QUICK_SWITCHER: handleQuickSwitcherShow,
  QUICKSWITCHER_HIDE: handleQuickSwitcherHide,
  OVERLAY_SET_INPUT_LOCKED: handleQuickSwitcherHide,
  HIDE_ACTION_SHEET_QUICK_SWITCHER: handleQuickSwitcherHide,
  QUICKSWITCHER_SEARCH: function handleQuickSwitcherSearch(arg0) {
    ({ query, queryMode } = arg0);
    const trimmed = query.trim();
    if (null == _null) {
      return false;
    } else {
      if (queryMode !== queryMode) {
        if (null == queryMode) {
          items = [
            sortByMatchScore.AutocompleterResultTypes.USER,
            sortByMatchScore.AutocompleterResultTypes.GROUP_DM,
            sortByMatchScore.AutocompleterResultTypes.TEXT_CHANNEL,
            sortByMatchScore.AutocompleterResultTypes.GUILD,
            sortByMatchScore.AutocompleterResultTypes.APPLICATION,
            sortByMatchScore.AutocompleterResultTypes.GAME_PROFILE,
            sortByMatchScore.AutocompleterResultTypes.LINK,
            sortByMatchScore.AutocompleterResultTypes.IN_APP_NAVIGATION,
          ];
          _null.setResultTypes(items);
          let tmp6 = require;
        } else {
          if (tmp2) {
            const items1 = [sortByMatchScore.AutocompleterResultTypes.USER];
            setResultTypes(items1);
            tmp6 = require;
          } else {
            const items2 = [queryMode];
            setResultTypes(items2);
            tmp6 = require;
          }
          tmp2 =
            queryMode === sortByMatchScore.AutocompleterResultTypes.USER ||
            queryMode === sortByMatchScore.AutocompleterResultTypes.USER_GLOBAL;
        }
        let num = 5;
        if (null != queryMode) {
          num = 100;
        }
        _null.setLimit(num);
        const guildId = SelectedGuildStore.getGuildId();
        if (queryMode === tmp6(9226).AutocompleterResultTypes.USER) {
          if (null != guildId) {
            const obj = { userFilters: null };
            const obj2 = { guild: guildId, friends: true };
            obj.userFilters = obj2;
            _null.setOptions(obj, true);
          }
        }
        if (queryMode === tmp6(9226).AutocompleterResultTypes.VOICE_CHANNEL) {
          _null.setOptions({ voiceChannelGuildFilter: null }, true);
        } else {
          _null.setOptions({ userFilters: null, voiceChannelGuildFilter: "DARK" }, true);
        }
      }
      if (queryMode === sortByMatchScore.AutocompleterResultTypes.USER) {
        let guildId1 = SelectedGuildStore.getGuildId();
        if (guildId1 == null) {
          guildId1 = null;
        }
        _null.search(trimmed, guildId1);
      } else {
        _null.search(trimmed, undefined);
      }
    }
  },
  QUICKSWITCHER_SELECT: function handleQuickSwitcherSelect(selectedIndex) {
    selectedIndex = selectedIndex.selectedIndex;
  },
  QUICKSWITCHER_SWITCH_TO: function handleQuickSwitcherSwitchTo() {
    if (c28) {
      return false;
    } else {
      c28 = true;
      const Storage = Storage2.Storage;
      const result = Storage.set(seenQSTutorial, true);
    }
  },
  CHANNEL_SELECT: function handleChannelSelect(channelId) {
    channelId = channelId.channelId;
    let obj4 = null;
    if (null != channelId) {
      if (!isStaticChannelRoute(channelId)) {
        obj4 = channelId;
        found = found2.filter((item) => item !== obj);
        found2 = found;
        found.unshift(channelId);
        if (found2.length > 8) {
          found2.length = 8;
        }
        const obj = { type: "channel", id: channelId };
        obj4 = obj;
        found1 = found3.filter((type) => !(type.type === obj.type && type.id === tmp.id));
        found3 = found1;
        found1.unshift(obj);
        if (found3.length > 8) {
          found3.length = 8;
        }
        const sidebarState = ChannelSectionStore.getSidebarState(channelId);
        let type;
        if (sidebarState != null) {
          type = sidebarState.type;
        }
        if (type === obj4(8481).SidebarType.VIEW_CHANNEL) {
          if (sidebarState.channelId !== channelId) {
            if (null != ChannelSectionStore.getCurrentSidebarChannelId(channelId)) {
              if (null == ChannelSectionStore.getGuildSidebarState(tmp)) {
                const channelId2 = sidebarState.channelId;
                obj4 = channelId2;
                found2 = found2.filter((item) => item !== obj);
                found2.unshift(channelId2);
                if (found2.length > 8) {
                  found2.length = 8;
                }
                const obj3 = { type: "channel", id: channelId2 };
                obj4 = obj3;
                found3 = found3.filter((type) => !(type.type === obj.type && type.id === tmp.id));
                found3.unshift(obj3);
                if (found3.length > 8) {
                  found3.length = 8;
                }
                obj4 = {
                  parentId: channelId,
                  channelId: sidebarState.channelId,
                  historyBeforeRestore: found2,
                  recentHistoryBeforeRestore: found3,
                };
                const _queueMicrotask = queueMicrotask;
                queueMicrotask(() => {
                  if (c38 === obj4) {
                    c38 = null;
                  }
                });
              }
            }
          }
        }
      }
    }
    return false;
  },
  CONJURE_PAGES_VISIT: function handleConjurePagesVisit(projectId) {
    projectId = projectId.projectId;
    c38 = null;
    if (null == projectId) {
      return false;
    } else {
      const obj = { type: "conjure_project", id: projectId };
      found = found1.filter((type) => !(type.type === obj.type && type.id === tmp.id));
      found1 = found;
      found.unshift(obj);
      if (found1.length > 8) {
        found1.length = 8;
      }
    }
  },
  CONJURE_PROJECT_DELETE_SUCCESS: handleConjureProjectRemoved,
  CONJURE_PROJECT_ACCESS_REFUSED: handleConjureProjectRemoved,
  CONJURE_PROJECTS_FETCH_SUCCESS: handleConjureProjectsUpdated,
  CONJURE_PROJECT_UPDATE_SUCCESS: handleConjureProjectsUpdated,
  CONJURE_PROJECT_CREATE_SUCCESS: handleConjureProjectsUpdated,
  SIDEBAR_VIEW_CHANNEL: function handleSidebarViewChannel(sidebarType) {
    c38 = null;
    if (sidebarType.sidebarType !== SidebarActionTypes.SidebarType.VIEW_CHANNEL) {
      return false;
    } else {
      if (tmp2) {
        ({ historyBeforeRestore: found, recentHistoryBeforeRestore: found1 } = tmp);
      }
      const channelId = sidebarType.channelId;
      let obj = channelId;
      found = found.filter((item) => item !== obj);
      found.unshift(channelId);
      if (found.length > 8) {
        found.length = 8;
      }
      obj = { type: "channel", id: channelId };
      found1 = found1.filter((type) => !(type.type === obj.type && type.id === tmp.id));
      found1.unshift(obj);
      if (found1.length > 8) {
        found1.length = 8;
      }
    }
  },
  CHANNEL_RTC_UPDATE_CHAT_OPEN: function handleChannelRTCUpdateChatOpen(channelId) {
    channelId = channelId.channelId;
    if (channelId.chatOpen) {
      if (found[0] !== channelId) {
        let obj = channelId;
        found = found.filter((item) => item !== obj);
        found.unshift(channelId);
        if (found.length > 8) {
          found.length = 8;
        }
        obj = { type: "channel", id: channelId };
        found1 = found1.filter((type) => !(type.type === obj.type && type.id === tmp.id));
        found1.unshift(obj);
        if (found1.length > 8) {
          found1.length = 8;
        }
      }
    }
    return false;
  },
  GAME_AUTOCOMPLETE_FETCH_SUCCESS: handleGameAutocompleteSettled,
  GAME_AUTOCOMPLETE_FETCH_FAILURE: handleGameAutocompleteSettled,
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/quickswitcher/QuickSwitcherStore.tsx");

export default quickSwitcherStoreClass;
export { generateResultFromId };
