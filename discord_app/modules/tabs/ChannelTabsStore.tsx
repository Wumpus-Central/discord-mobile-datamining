// discord_app/modules/tabs/ChannelTabsStore.tsx
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import FrecencyDefault from "../../lib/Frecency.tsx";
import _objectWithoutProperties from "../../../_runtime/metro/00109__objectWithoutProperties.js";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import ApexExperimentStore from "../experiments/apex/ApexExperimentStore.tsx";
import AuthenticationStore from "../../stores/AuthenticationStore.tsx";
import DefaultRouteStore from "../../stores/DefaultRouteStore.tsx";
import SelectedChannelStore from "../../stores/SelectedChannelStore.tsx";
import SelectedGuildStore from "../../stores/SelectedGuildStore.tsx";
import UserStore from "../../stores/UserStore.tsx";

let handleChannelSelect = fn;
function _toPropertyKey(obj) {
  let StringResult = obj;
  if (typeof obj === "object") {
    StringResult = obj;
    if (obj) {
      const _Symbol = Symbol;
      if (undefined !== obj[Symbol.toPrimitive]) {
        const call = tmp3.call;
        if (typeof call === "unknown") {
          let callResult = tmp3("string");
        } else {
          callResult = call(obj, "string");
        }
        StringResult = callResult;
        if (typeof callResult === "object") {
          const _TypeError = TypeError;
          const typeError = new TypeError("@@toPrimitive must return a primitive value.");
          throw typeError;
        }
      } else {
        const _String = String;
        StringResult = String(obj);
      }
    }
  }
  let text = StringResult;
  if (typeof StringResult !== "symbol") {
    text = `${tmp}`;
  }
  return text;
}
function pruneOpenedChannels() {
  const keys = Object.keys(closure_28.usageHistory);
  for (const item10017 of keys) {
    if (!set.has(item10017)) {
      let usageHistory = closure_28.usageHistory;
      delete tmp2[tmp];
    }
    continue;
  }
  set = new Set(closure_28.frequently);
}
function recordClosedTab(id) {
  set.delete(id.id);
  if ("channel" === id.kind) {
    const channelId = id.channelId;
    const obj = { channelId, guildId: id.guildId, closedAt: null };
    const _Date = Date;
    obj.closedAt = Date.now();
    items = [obj];
    HermesBuiltin.arraySpread(
      closure_23.filter((channelId) => channelId.channelId !== channelId),
      1,
    );
    closure_23 = items.slice(0, 10);
  }
}
function createTab(routeTabForLocation, arg1) {
  let tmp = arg1;
  if (arg1 === undefined) {
    tmp = tabId;
  }
  handleChannelSelect = tmp;
  let tmp2;
  if (null != tmp) {
    let found = items.find((id) => id.id === closure_0);
    if (found == null) {
      found = items.find((id) => id.id === tabId);
    }
    tmp2 = found;
  }
  if (null != tmp2) {
    const entries = tmp2.entries;
    const _Math = Math;
    const substr = entries.slice(Math.max(0, tmp2.index - 10), tmp2.index + 1);
    let mapped = substr.map((item) => {
      const merged = Object.assign(item);
      return {};
    });
  } else {
    mapped = [];
  }
  if (null == atResult) {
    items = [];
    items[HermesBuiltin.arraySpread(mapped, 0)] = routeTabForLocation;
    let substr1 = items.slice(-11);
  } else {
    handleChannelSelect(13864);
    substr1 = mapped;
  }
  const obj2 = { id: null };
  closure_17 = tmp12 + 1;
  obj2.id = String(+closure_17);
  let merged = Object.assign(routeTabForLocation);
  obj2.pinned = false;
  obj2.entries = substr1;
  obj2.index = substr1.length - 1;
  return obj2;
}
function getScrollPositionTabPrefix(arg0) {
  return "tab:" + arg0 + ":";
}
function forgetScrollPositions(set) {
  items = [...set];
  closure_0 = items.map(getScrollPositionTabPrefix);
  function _loop(item10017) {
    if (item10017.some((item) => item10017.startsWith(item))) {
      map.delete(item10017);
    }
  }
  const keys = map.keys();
  for (const item10017 of keys) {
    let _loopResult = _loop(item10017);
    continue;
  }
}
function navigateTo(routeTabForLocation2) {
  if (tabsExperimentEnabled) {
    closure_18 = null;
    c19 = null;
    if (null == routeTabForLocation2) {
      return false;
    } else if (0 === items.length) {
      const tmp43 = createTab(routeTabForLocation2);
      items = [tmp43];
      id = tmp43.id;
    } else {
      const found = items.find((id) => id.id === id);
      if (null != found) {
        if (!obj2.isSameTabLocation(found, routeTabForLocation2)) {
          const tmp4 = getHistoryStep(found, routeTabForLocation2);
          if (null != tmp4) {
            const found1 = items.find((id) => id.id === tabId);
            let flag3 = false;
            if (tabsExperimentEnabled) {
              flag3 = false;
              if (null != found1) {
                const sum = found1.index + tmp4;
                closure_131_0 = sum;
                closure_131_1 = tmp34;
                flag3 = false;
                if (null != found1.entries[sum]) {
                  let hasItem = null != id;
                  if (hasItem) {
                    tabId = undefined;
                    if (obj != null) {
                      tabId = obj.tabId;
                    }
                    hasItem = tabId === id;
                  }
                  if (hasItem) {
                    hasItem = set.has(id);
                  }
                  if (!hasItem) {
                    obj = null;
                  }
                  items = items.map((id) => {
                    let tmp = id;
                    if (id.id === tabId) {
                      index = { id: id.id, pinned: true === id.pinned };
                      const merged = Object.assign(found);
                      index.entries = id.entries;
                      index.index = index;
                      tmp = index;
                    }
                    return tmp;
                  });
                }
              }
            }
            const tmp11 = flag3;
          } else {
            let hasItem1 = null != id;
            if (hasItem1) {
              let tabId1;
              if (obj != null) {
                tabId1 = obj.tabId;
              }
              hasItem1 = tabId1 === id;
            }
            if (hasItem1) {
              hasItem1 = set.has(id);
            }
            if (!hasItem1) {
              obj = null;
            }
            if (found.pinned) {
              closure_129_0 = routeTabForLocation2;
              const found2 = items.find((item) => handleChannelSelect(13864).isSameTabLocation(item, closure_0));
              if (null != found2) {
                ({ id: c19, id } = found2);
              } else {
                const currentUser = UserStore.getCurrentUser();
                let isStaffResult;
                if (currentUser != null) {
                  isStaffResult = currentUser.isStaff();
                }
                let num = 9;
                if (true === isStaffResult) {
                  num = 25;
                }
                if (items.length < num) {
                  const tmp17 = createTab(routeTabForLocation2);
                  const items1 = [];
                  items1[HermesBuiltin.arraySpread(items, 0)] = tmp17;
                  items = items1;
                  if (null != id) {
                    obj = { tabId: tmp17.id, openerId: id, survivesSwitchToOpener: true };
                  }
                  id = tmp17.id;
                }
              }
              closure_18 = id;
              handleChannelSelect = id;
              const mapped = items.map((id) => {
                let tmp = id;
                if (id.id === routeTabForLocation2) {
                  const obj = {};
                  const merged = Object.assign(id);
                  obj.pinned = false;
                  tmp = obj;
                }
                return tmp;
              });
              const items2 = [];
              HermesBuiltin.arraySpread(
                mapped.filter((pinned) => !pinned.pinned),
                HermesBuiltin.arraySpread(
                  mapped.filter((pinned) => pinned.pinned),
                  0,
                ),
              );
              closure_130_0 = routeTabForLocation2;
              items = items2.map((id) => {
                if (id.id !== tabId) {
                  return id;
                } else {
                  entries = id.entries;
                  items = [];
                  items[HermesBuiltin.arraySpread(entries.slice(0, id.index + 1), 0)] = obj;
                  const substr = items.slice(-50);
                  obj = { id: id.id, pinned: true === id.pinned };
                  const diff = substr.length - 1;
                  const merged = Object.assign(obj);
                  obj.entries = substr;
                  obj.index = diff;
                  return obj;
                }
              });
              const arraySpreadResult = HermesBuiltin.arraySpread(
                mapped.filter((pinned) => pinned.pinned),
                0,
              );
            } else {
              handleChannelSelect = routeTabForLocation2;
              items = items.map((id) => {
                if (id.id !== tabId) {
                  return id;
                } else {
                  entries = id.entries;
                  items = [];
                  items[HermesBuiltin.arraySpread(entries.slice(0, id.index + 1), 0)] = obj;
                  const substr = items.slice(-50);
                  obj = { id: id.id, pinned: true === id.pinned };
                  const diff = substr.length - 1;
                  const merged = Object.assign(obj);
                  obj.entries = substr;
                  obj.index = diff;
                  return obj;
                }
              });
            }
          }
          return tmp11;
        }
        obj2 = handleChannelSelect(13864);
      }
      return false;
    }
  } else {
    return false;
  }
}
function getHistoryStep(found, routeTabForLocation2) {
  if ("POP" === obj.getHistory().action) {
    if (!tmp2Result.isSameTabLocation(found, routeTabForLocation2)) {
      items = [-1, 1];
      const iter = items[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp10 = found.entries[found.index + nextResult];
        if (null != tmp10) {
          let obj2 = handleChannelSelect(13864);
          if (obj2.isSameTabLocation(tmp11, routeTabForLocation2)) {
            iter.return();
            return nextResult;
          }
        }
        continue;
      }
      return null;
    }
    tmp2Result = handleChannelSelect(13864);
  }
  return null;
}
function initializeTabs() {
  if (c21) {
    if (0 === items.length) {
      const _window4 = window;
      let routeTabForLocation = routeTabForLocation2(13864).getRouteTabForLocation(window.location);
      if (null == routeTabForLocation) {
        const currentlySelectedChannelId = SelectedChannelStore.getCurrentlySelectedChannelId();
        let tmp56 = null;
        if (null != currentlySelectedChannelId) {
          tmp56 = null;
          if (!isStaticChannelRoute(currentlySelectedChannelId)) {
            const obj2 = { kind: "channel", channelId: currentlySelectedChannelId, guildId: null };
            let guildId = SelectedGuildStore.getGuildId();
            if (guildId == null) {
              guildId = null;
            }
            obj2.guildId = guildId;
            tmp56 = obj2;
          }
        }
        routeTabForLocation = tmp56;
      }
      let flag4 = null != routeTabForLocation;
      if (flag4) {
        const tmp61 = createTab(routeTabForLocation);
        items = [tmp61];
        let id = tmp61.id;
        flag4 = true;
      }
      let tmp48 = flag4;
      const obj9 = routeTabForLocation2(13864);
    } else {
      tmp48 = trimToMaxTabs();
    }
    return tmp48;
  } else {
    c21 = true;
    const _performance = performance;
    const first = performance.getEntriesByType("navigation")[0];
    let type;
    if (first != null) {
      type = first.type;
    }
    if ("reload" === type) {
      if (items.some((id) => id.id === id)) {
        const _window3 = window;
        let routeTabForLocation1 = routeTabForLocation2(13864).getRouteTabForLocation(window.location);
        if (null == routeTabForLocation1) {
          const currentlySelectedChannelId1 = SelectedChannelStore.getCurrentlySelectedChannelId();
          let tmp42 = null;
          if (null != currentlySelectedChannelId1) {
            tmp42 = null;
            if (!isStaticChannelRoute(currentlySelectedChannelId1)) {
              const obj3 = { kind: "channel", channelId: currentlySelectedChannelId1, guildId: null };
              let guildId1 = SelectedGuildStore.getGuildId();
              if (guildId1 == null) {
                guildId1 = null;
              }
              obj3.guildId = guildId1;
              tmp42 = obj3;
            }
          }
          routeTabForLocation1 = tmp42;
        }
        let flag2 = false !== navigateTo(routeTabForLocation1);
        const obj7 = routeTabForLocation2(13864);
      }
      if (!flag2) {
        flag2 = tmp2;
      }
      return flag2;
    }
    const _window = window;
    if (window.location.pathname === closure_11.APP) {
      if (items.length > 1) {
        flag2 = false;
      }
    }
    tmp2 = trimToMaxTabs();
    const _window2 = window;
    routeTabForLocation2 = routeTabForLocation2(13864).getRouteTabForLocation(window.location);
    if (null == routeTabForLocation2) {
      const currentlySelectedChannelId2 = SelectedChannelStore.getCurrentlySelectedChannelId();
      let tmp16 = null;
      if (null != currentlySelectedChannelId2) {
        tmp16 = null;
        if (!isStaticChannelRoute(currentlySelectedChannelId2)) {
          const obj4 = { kind: "channel", channelId: currentlySelectedChannelId2, guildId: null };
          let guildId2 = SelectedGuildStore.getGuildId();
          if (guildId2 == null) {
            guildId2 = null;
          }
          obj4.guildId = guildId2;
          tmp16 = obj4;
        }
      }
      routeTabForLocation2 = tmp16;
    }
    if (routeTabForLocation2 == null) {
      const obj5 = { pathname: DefaultRouteStore.defaultRoute };
      routeTabForLocation2 = tmp11(13864).getRouteTabForLocation(obj5);
      const tmp11Result = tmp11(13864);
    }
    flag2 = false;
    if (null != routeTabForLocation2) {
      const atResult = items.at(-1);
      if (null == atResult) {
        const tmp33 = createTab(routeTabForLocation2, null);
        const items1 = [];
        items1[HermesBuiltin.arraySpread(items, 0)] = tmp33;
        items = items1;
        id = tmp33.id;
        flag2 = true;
      } else {
        if (atResult.pinned) {
          const currentUser = UserStore.getCurrentUser();
          let isStaffResult;
          if (currentUser != null) {
            isStaffResult = currentUser.isStaff();
          }
        }
        id = atResult.id;
        if (atResult.pinned) {
          routeTabForLocation2 = atResult.id;
          const mapped = items.map((id) => {
            let tmp = id;
            if (id.id === routeTabForLocation2) {
              const obj = {};
              const merged = Object.assign(id);
              obj.pinned = false;
              tmp = obj;
            }
            return tmp;
          });
          const items2 = [];
          HermesBuiltin.arraySpread(
            mapped.filter((pinned) => !pinned.pinned),
            HermesBuiltin.arraySpread(
              mapped.filter((pinned) => pinned.pinned),
              0,
            ),
          );
          items = items2;
          const arraySpreadResult = HermesBuiltin.arraySpread(
            mapped.filter((pinned) => pinned.pinned),
            0,
          );
        }
        flag2 = true;
        if (!tmp11Result2.isSameTabLocation(atResult, routeTabForLocation2)) {
          items = items.map((id) => {
            if (id.id !== tabId) {
              return id;
            } else {
              entries = id.entries;
              items = [];
              items[HermesBuiltin.arraySpread(entries.slice(0, id.index + 1), 0)] = obj;
              const substr = items.slice(-50);
              obj = { id: id.id, pinned: true === id.pinned };
              const diff = substr.length - 1;
              const merged = Object.assign(obj);
              obj.entries = substr;
              obj.index = diff;
              return obj;
            }
          });
          flag2 = true;
        }
        tmp11Result2 = tmp11(13864);
      }
    }
    let obj = routeTabForLocation2(13864);
  }
}
function trimToMaxTabs() {
  const currentUser = UserStore.getCurrentUser();
  let isStaffResult;
  if (currentUser != null) {
    isStaffResult = currentUser.isStaff();
  }
  let num = 9;
  if (true === isStaffResult) {
    num = 25;
  }
  const diff = items.length - num;
  if (diff <= 0) {
    return false;
  } else {
    const _Set = Set;
    const found = items.filter((id) => id.id !== tabId);
    const substr = found.slice(-diff);
    set = new Set(substr.map((id) => id.id));
    items = items.filter((id) => !set.has(id.id));
    let tmp6 = null != _null;
    if (tmp6) {
      let hasItem = set.has(_null.tabId);
      if (!hasItem) {
        hasItem = set.has(_null.openerId);
      }
      tmp6 = hasItem;
    }
    if (tmp6) {
      _null = null;
    }
    return true;
  }
}
function handleChannelDelete(channel) {
  channel = channel.channel;
  let isStrandedBackgroundTab;
  if (tabsExperimentEnabled) {
    isStrandedBackgroundTab = function isStrandedBackgroundTab(kind) {
      let tmp = "channel" === kind.kind;
      if (tmp) {
        tmp = kind.channelId === channel.id;
      }
      if (tmp) {
        tmp = kind.id !== tabId;
      }
      return tmp;
    };
    if (items.some(isStrandedBackgroundTab)) {
      const _Set = Set;
      const found = items.filter(isStrandedBackgroundTab);
      set = new Set(found.map((id) => id.id));
      let tmp9 = null != _null;
      if (tmp9) {
        let hasItem = set.has(_null.tabId);
        if (!hasItem) {
          hasItem = set.has(_null.openerId);
        }
        tmp9 = hasItem;
      }
      if (tmp9) {
        _null = null;
      }
      forgetScrollPositions(set);
      items = items.filter((kind) => {
        if (typeof isStrandedBackgroundTab === "function") {
          let tmp2 = "channel" === kind.kind;
          if (tmp2) {
            tmp2 = kind.channelId === channel.id;
          }
          if (tmp2) {
            tmp2 = kind.id !== tabId;
          }
          return !tmp2;
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      });
    } else {
      return false;
    }
  } else {
    return false;
  }
}
function getLoadedSavedTabs() {
  const obj = {};
  const entries = Object.entries(closure_28.usageHistory);
  while (tmp2 !== undefined) {
    let tmp5 = _slicedToArray(tmp3, 2);
    let obj3 = { totalUses: null, recentUses: null };
    ({ totalUses: obj2.totalUses, recentUses: obj2.recentUses } = tmp5[1]);
    obj[tmp5[0]] = obj3;
    continue;
  }
  return { tabs: items, activeTabId: tabId, openedChannels: obj };
}
function loadTabsForUser(id) {
  if (null != c39) {
    let obj = {};
    let merged = Object.assign(dependencyMap);
    obj[c39] = getLoadedSavedTabs();
    dependencyMap = obj;
  }
  c39 = id;
  let tmp6 = null;
  if (null != id) {
    tmp6 = dependencyMap[id];
  }
  let tabs;
  if (tmp6 != null) {
    tabs = tmp6.tabs;
  }
  if (tabs == null) {
    tabs = [];
  }
  const mapped = tabs.map((id) => {
    if ("route" === id.kind) {
      ({ routePath: obj2.routePath, routeLabel: obj2.routeLabel } = id);
      let obj = { kind: "route", routePath: null, routeLabel: null };
      const obj3 = { kind: "route", routePath: null, routeLabel: null };
    } else {
      obj = { kind: "channel", channelId: null, guildId: null };
      ({ channelId: obj.channelId, guildId: obj.guildId } = id);
    }
    const obj4 = { id: id.id, pinned: true === id.pinned };
    ({ entries, index } = id);
    const merged = Object.assign(obj);
    obj4.entries = entries;
    obj4.index = index;
    let tmp2 = obj4;
    if (Array.isArray(obj4.entries)) {
      tmp2 = obj4;
      if (obj4.entries.length > 50) {
        const _Math = Math;
        const _Math2 = Math;
        const bound = Math.min(Math.max(obj4.index, 0), obj4.entries.length - 1);
        const _Math3 = Math;
        const bound1 = Math.min(bound, obj4.entries.length - 50);
        const obj7 = {};
        const merged1 = Object.assign(obj4);
        const entries1 = obj4.entries;
        obj7.entries = entries1.slice(bound1, bound1 + 50);
        obj7.index = bound - bound1;
        tmp2 = obj7;
      }
    }
    return tmp2;
  });
  items = [...mapped.filter((pinned) => pinned.pinned), ...mapped.filter((pinned) => !pinned.pinned)];
  let activeTabId;
  if (tmp6 != null) {
    activeTabId = tmp6.activeTabId;
  }
  if (activeTabId == null) {
    activeTabId = null;
  }
  tabId = activeTabId;
  closure_17 =
    items.reduce((acc, id) => {
      const NumberResult = Number(id.id);
      let tmp2 = acc;
      if (Number.isFinite(NumberResult)) {
        tmp2 = acc;
        if (NumberResult > acc) {
          tmp2 = NumberResult;
        }
      }
      return tmp2;
    }, 0) + 1;
  let someResult = null == tabId;
  if (!someResult) {
    someResult = items.some((id) => id.id === tabId);
  }
  if (!someResult) {
    const first = items[0];
    id = undefined;
    if (first != null) {
      id = first.id;
    }
    if (id == null) {
      id = null;
    }
    tabId = id;
  }
  c16 = null;
  new Set();
  closure_23 = [];
  map.clear();
  let openedChannels;
  if (tmp6 != null) {
    openedChannels = tmp6.openedChannels;
  }
  closure_28.overwriteHistory(
    (function readSavedUsages(openedChannels) {
      const obj = {};
      if (null != openedChannels) {
        if (typeof openedChannels === "object") {
          const _Object = Object;
          const entries = Object.entries(openedChannels);
          const tmp20 = entries[Symbol.iterator]();
          while (tmp20 !== undefined) {
            let tmp5 = _slicedToArray(tmp2, 2);
            [tmp6, tmp7] = tmp5;
            let recentUses;
            if (tmp7 != null) {
              recentUses = tmp7.recentUses;
            }
            if (Array.isArray(recentUses)) {
              let recentUses1 = tmp7.recentUses;
              let found = recentUses1.filter((item) => {
                let tmp = typeof item === "number";
                if (typeof item === "number") {
                  tmp = item > 0;
                }
                return tmp;
              });
            } else {
              found = [];
            }
            let arr3 = found;
            let totalUses;
            if (tmp7 != null) {
              totalUses = tmp7.totalUses;
            }
            let tmp13 = typeof totalUses === "number";
            if (typeof totalUses === "number") {
              tmp13 = 0 !== arr3.length;
            }
            if (tmp13) {
              let obj2 = { totalUses: tmp7.totalUses, recentUses: null, frecency: -1, score: 0 };
              obj2.recentUses = arr3;
              obj[tmp6] = obj2;
            }
            continue;
          }
          return obj;
        }
      }
      return obj;
    })(openedChannels),
  );
  pruneOpenedChannels();
  c21 = false;
}
const Constants = fn(1071);
({ ME: closure_10, Routes: closure_11 } = Constants);
const isStaticChannelRoute = fn(5098).isStaticChannelRoute;
let items = [];
let tabId = null;
let c16 = null;
let closure_17 = 1;
let c18 = null;
let c19 = null;
let c20 = false;
let c21 = false;
let tabsExperimentEnabled = false;
let closure_23 = [];
let set = new Set();
let frequently = null;
const map = new Map();
let closure_27 = [];
let closure_28 = new FrecencyDefault({
  computeBonus() {
    return 100;
  },
  lookupKey(arg0) {
    return arg0;
  },
  afterCompute() {},
  numFrequentlyItems: 10,
});
let dependencyMap = {};
let c39 = null;
const PersistedStore = initializeDefault.PersistedStore;
class ChannelTabsStore extends PersistedStore {}
const prototype = ChannelTabsStore.prototype;
prototype["initialize"] = function initialize(arg0) {
  let obj = arg0;
  this.waitFor(
    ApexExperimentStore,
    AuthenticationStore,
    DefaultRouteStore,
    SelectedChannelStore,
    SelectedGuildStore,
    UserStore,
  );
  items = [ApexExperimentStore];
  this.syncWith(items, () => {
    tabsExperimentEnabled = handleChannelSelect(dependencyMap[13]).getTabsExperimentEnabled(
      "ChannelTabsStore.syncWith",
    );
    let flag = tabsExperimentEnabled !== tabsExperimentEnabled;
    if (flag) {
      if (tabsExperimentEnabled) {
        tabsExperimentEnabled = closure_1_20;
      }
      flag = true;
      if (tabsExperimentEnabled) {
        initializeTabs();
        flag = true;
      }
    }
    return flag;
  });
  if (arg0 == null) {
    obj = {};
  }
  closure_38 = obj;
  c39 = null;
  loadTabsForUser(AuthenticationStore.getId());
  tabsExperimentEnabled = handleChannelSelect(13865).getTabsExperimentEnabled("ChannelTabsStore.initialize");
  if (tabsExperimentEnabled !== tabsExperimentEnabled) {
    if (tabsExperimentEnabled) {
      tabsExperimentEnabled = c20;
    }
    if (tabsExperimentEnabled) {
      initializeTabs();
    }
  }
  const obj3 = handleChannelSelect(13865);
};
prototype["getState"] = function getState() {
  if (null == c39) {
    let obj = closure_38;
  } else {
    obj = {};
    const merged = Object.assign(closure_38);
    obj[c39] = getLoadedSavedTabs();
  }
  return obj;
};
prototype["getTabs"] = function getTabs() {
  return items;
};
prototype["getActiveTabId"] = function getActiveTabId() {
  return tabId;
};
prototype["getActiveTab"] = function getActiveTab() {
  let found = items.find((id) => id.id === tabId);
  if (found == null) {
    found = null;
  }
  return found;
};
prototype["getTabUnpinnedAtLimit"] = function getTabUnpinnedAtLimit() {
  let found = items.find((id) => id.id === closure_1_18);
  if (found == null) {
    found = null;
  }
  return found;
};
prototype["getTabRefocusedFromPinned"] = function getTabRefocusedFromPinned() {
  let found = items.find((id) => id.id === closure_1_19);
  if (found == null) {
    found = null;
  }
  return found;
};
prototype["getOtherTabsToClose"] = function getOtherTabsToClose(tabId, mode) {
  closure_0 = tabId;
  closure_1 = mode;
  const findIndexResult = items.findIndex((id) => id.id === set);
  _objectWithoutProperties = findIndexResult;
  if (-1 === findIndexResult) {
    items = [];
  } else {
    items = items.filter((pinned, index) => {
      pinned = pinned.pinned;
      let tmp = !pinned;
      if (!pinned) {
        tmp = index !== findIndexResult;
      }
      if (tmp) {
        let tmp4 = "all" === closure_1;
        if (!tmp4) {
          tmp4 = index > findIndexResult;
        }
        tmp = tmp4;
      }
      return tmp;
    });
  }
  return items;
};
prototype["getCloseOtherTabsCount"] = function getCloseOtherTabsCount(arg0) {
  closure_0 = arg0;
  const all = "all";
  const findIndexResult = items.findIndex((id) => id.id === set);
  _objectWithoutProperties = findIndexResult;
  if (-1 === findIndexResult) {
    items = [];
  } else {
    items = items.filter((pinned, index) => {
      pinned = pinned.pinned;
      let tmp = !pinned;
      if (!pinned) {
        tmp = index !== findIndexResult;
      }
      if (tmp) {
        let tmp4 = "all" === closure_1;
        if (!tmp4) {
          tmp4 = index > findIndexResult;
        }
        tmp = tmp4;
      }
      return tmp;
    });
  }
  return items.length;
};
prototype["getCloseTabsToRightCount"] = function getCloseTabsToRightCount(arg0) {
  closure_0 = arg0;
  const right = "right";
  const findIndexResult = items.findIndex((id) => id.id === set);
  _objectWithoutProperties = findIndexResult;
  if (-1 === findIndexResult) {
    items = [];
  } else {
    items = items.filter((pinned, index) => {
      pinned = pinned.pinned;
      let tmp = !pinned;
      if (!pinned) {
        tmp = index !== findIndexResult;
      }
      if (tmp) {
        let tmp4 = "all" === closure_1;
        if (!tmp4) {
          tmp4 = index > findIndexResult;
        }
        tmp = tmp4;
      }
      return tmp;
    });
  }
  return items.length;
};
prototype["getRecentlyClosed"] = function getRecentlyClosed() {
  return closure_23;
};
prototype["getFrequentlyOpenedChannelIds"] = function getFrequentlyOpenedChannelIds() {
  frequently = usageHistory.frequently;
  if (frequently !== frequently) {
    closure_27 = frequently.filter((item) => {
      let num;
      if (usageHistory.usageHistory[item] != null) {
        num = tmp.totalUses;
      }
      if (num == null) {
        num = 0;
      }
      return num >= 2;
    });
  }
  return closure_27;
};
prototype["getAppStartRoute"] = function getAppStartRoute() {
  let activeTab = null;
  if (tabsExperimentEnabled) {
    activeTab = null;
    if (items.length > 1) {
      const self = this;
      activeTab = this.getActiveTab();
    }
  }
  if (null == activeTab) {
    return null;
  } else if ("route" === activeTab.kind) {
    const obj2 = { path: null, isPage: true };
    activeTab = activeTab.routePath;
    obj2.path = activeTab;
  } else {
    let guildId = activeTab.guildId;
    if (guildId == null) {
      guildId = refs;
    }
    const obj = { path: closure_1_11.CHANNEL(guildId, activeTab.channelId), isPage: false };
  }
};
prototype["getMaxTabs"] = function getMaxTabs() {
  const currentUser = UserStore.getCurrentUser();
  let isStaffResult;
  if (currentUser != null) {
    isStaffResult = currentUser.isStaff();
  }
  let num = 9;
  if (true === isStaffResult) {
    num = 25;
  }
  return num;
};
prototype["isAtMaxTabs"] = function isAtMaxTabs() {
  const currentUser = UserStore.getCurrentUser();
  let isStaffResult;
  if (currentUser != null) {
    isStaffResult = currentUser.isStaff();
  }
  let num = 9;
  if (true === isStaffResult) {
    num = 25;
  }
  return items.length >= num;
};
prototype["canGoBackInActiveTab"] = function canGoBackInActiveTab() {
  const activeTab = this.getActiveTab();
  let tmp2 = null != activeTab;
  if (tmp2) {
    tmp2 = activeTab.index > 0;
  }
  return tmp2;
};
prototype["canGoForwardInActiveTab"] = function canGoForwardInActiveTab() {
  const activeTab = this.getActiveTab();
  let tmp2 = null != activeTab;
  if (tmp2) {
    tmp2 = activeTab.index < activeTab.entries.length - 1;
  }
  return tmp2;
};
prototype["getScrollPositionKey"] = function getScrollPositionKey(arg0, arg1) {
  let activeTab = null;
  if (tabsExperimentEnabled) {
    const self = this;
    activeTab = this.getActiveTab();
  }
  if (null != activeTab) {
    const _HermesInternal2 = HermesInternal;
    const _HermesInternal3 = HermesInternal;
    let combined = "" + "tab:" + activeTab.id + ":" + activeTab.index + ":" + arg0;
  } else {
    const _HermesInternal = HermesInternal;
    combined = "page:" + arg0;
  }
  return "" + combined + ":" + arg1;
};
prototype["getSavedScrollPosition"] = function getSavedScrollPosition(arg0) {
  return map.get(arg0);
};
ChannelTabsStore.displayName = "ChannelTabsStore";
ChannelTabsStore.persistKey = "ChannelTabsStore";
items = [
  (enabled) => {
    const obj = { tabs: [], activeTabId: null, enabled: null };
    let flag;
    if (enabled != null) {
      flag = enabled.enabled;
    }
    if (flag == null) {
      flag = false;
    }
    obj.enabled = flag;
    return obj;
  },
  (arg0) => {
    const id = AuthenticationStore.getId();
    if (null != arg0) {
      if (null != id) {
        let obj = {};
        obj[id] = arg0;
      }
      return obj;
    }
    obj = {};
  },
];
ChannelTabsStore.migrations = items;
handleChannelSelect = function handleChannelSelect(arg0) {
  ({ channelId, guildId } = arg0);
  let tmp2 = null;
  if (null != channelId) {
    tmp2 = null;
    if (!isStaticChannelRoute(channelId)) {
      const obj = { kind: "channel", channelId, guildId: null };
      if (guildId == null) {
        guildId = null;
      }
      obj.guildId = guildId;
      tmp2 = obj;
    }
  }
  return navigateTo(tmp2);
};
const channelTabsStore = new ChannelTabsStore(DispatcherDefault, {
  CHANNEL_TABS_OPEN: function handleOpenTab(location) {
    if (tabsExperimentEnabled) {
      const currentUser = UserStore.getCurrentUser();
      let isStaffResult;
      if (currentUser != null) {
        isStaffResult = currentUser.isStaff();
      }
      let num = 9;
      if (true === isStaffResult) {
        num = 25;
      }
      if (items.length < num) {
        const _location = location.location;
        if ("route" === _location.kind) {
          ({ routePath: obj3.routePath, routeLabel: obj3.routeLabel } = _location);
          let obj4 = { kind: "route", routePath: null, routeLabel: null };
          const obj = { kind: "route", routePath: null, routeLabel: null };
        } else {
          obj4 = { kind: "channel", channelId: null, guildId: null };
          ({ channelId: obj2.channelId, guildId: obj2.guildId } = _location);
        }
        const tmp23Result = createTab(obj4, undefined === location.sourceTabId ? tabId : location.sourceTabId);
        items = [];
        items[HermesBuiltin.arraySpread(items, 0)] = tmp23Result;
        if (null == tabId) {
          tabId = tmp23Result.id;
        } else if (true !== location.background) {
          const obj7 = { tabId: tmp23Result.id, openerId: tabId, survivesSwitchToOpener: false };
          c16 = obj7;
          tabId = tmp23Result.id;
        }
        if ("route" === tmp23Result.kind) {
          if (tmp23Result.routePath === closure_1_11.FRIENDS) {
            set.add(tmp23Result.id);
          }
        }
        set.delete(tmp23Result.id);
        let tmp13 = "channel" === tmp23Result.kind;
        if (tmp13) {
          tmp13 = !isStaticChannelRoute(tmp23Result.channelId);
        }
        if (tmp13) {
          const channelId = tmp23Result.channelId;
          closure_28.track(channelId);
          pruneOpenedChannels();
          closure_23 = closure_23.filter((channelId) => channelId.channelId !== channelId);
        }
      }
    }
    return false;
  },
  CHANNEL_TABS_CLOSE: function handleCloseTab(tabId) {
    tabId = tabId.tabId;
    let channelId = tabId;
    if (tabsExperimentEnabled) {
      const findIndexResult = items.findIndex((id) => id.id === channelId);
      if (-1 === findIndexResult) {
        return false;
      } else if (1 === items.length) {
        return false;
      } else {
        if (items[findIndexResult].id === tabId) {
          const id = items[findIndexResult].id;
          let tabId1;
          if (_null != null) {
            tabId1 = _null.tabId;
          }
          if (tabId1 === id) {
            let openerId = _null.openerId;
          } else {
            let openerId1;
            if (_null != null) {
              openerId1 = _null.openerId;
            }
            openerId = null;
            if (openerId1 === id) {
              openerId = _null.tabId;
            }
          }
          channelId = openerId;
          items = [];
          const substr = items.slice(0, findIndexResult);
          HermesBuiltin.arraySpread(substr.reverse(), HermesBuiltin.arraySpread(items.slice(findIndexResult + 1), 0));
          let found = items.find((id) => id.id === channelId);
          if (found == null) {
            found = items[0];
          }
          tabId = found.id;
          const arraySpreadResult = HermesBuiltin.arraySpread(items.slice(findIndexResult + 1), 0);
        }
        items = items.filter((id) => id.id !== channelId);
        const _Set = Set;
        const items1 = [tabId];
        set = new Set(items1);
        let tmp22 = null != _null;
        if (tmp22) {
          let hasItem = set.has(_null.tabId);
          if (!hasItem) {
            hasItem = set.has(_null.openerId);
          }
          tmp22 = hasItem;
        }
        if (tmp22) {
          _null = null;
        }
        const _Set2 = Set;
        const items2 = [tabId];
        const set1 = new Set(items2);
        forgetScrollPositions(set1);
        channelId = undefined;
        set.delete(items[findIndexResult].id);
        if ("channel" === items[findIndexResult].kind) {
          channelId = tmp41.channelId;
          const obj = { channelId, guildId: tmp41.guildId, closedAt: null };
          const _Date = Date;
          obj.closedAt = Date.now();
          const items3 = [obj];
          HermesBuiltin.arraySpread(
            closure_23.filter((channelId) => channelId.channelId !== channelId),
            1,
          );
          closure_23 = items3.slice(0, 10);
        }
      }
    } else {
      return false;
    }
  },
  CHANNEL_TABS_CLOSE_OTHERS: function handleCloseOtherTabs(tabId) {
    tabId = tabId.tabId;
    set = undefined;
    if (tabsExperimentEnabled) {
      set = tabId;
      dependencyMap = tmp;
      const findIndexResult = items.findIndex((id) => id.id === set);
      _objectWithoutProperties = findIndexResult;
      if (-1 === findIndexResult) {
        items = [];
      } else {
        items = items.filter((pinned, index) => {
          pinned = pinned.pinned;
          let tmp = !pinned;
          if (!pinned) {
            tmp = index !== findIndexResult;
          }
          if (tmp) {
            let tmp4 = "all" === closure_1;
            if (!tmp4) {
              tmp4 = index > findIndexResult;
            }
            tmp = tmp4;
          }
          return tmp;
        });
      }
      if (0 === items.length) {
        return false;
      } else {
        const _Set = Set;
        set = new Set(items.map((id) => id.id));
        let hasItem = null != tabId;
        if (hasItem) {
          hasItem = set.has(tabId);
        }
        items = items.filter((id) => !set.has(id.id));
        let tmp9 = null != _null;
        if (tmp9) {
          let hasItem1 = set.has(_null.tabId);
          if (!hasItem1) {
            hasItem1 = set.has(_null.openerId);
          }
          tmp9 = hasItem1;
        }
        if (tmp9) {
          _null = null;
        }
        forgetScrollPositions(set);
        const reversed = items.reverse();
        const item = reversed.forEach(recordClosedTab);
      }
    } else {
      return false;
    }
  },
  CHANNEL_TABS_SET_ACTIVE: function handleSetActiveTab(tabId) {
    tabId = tabId.tabId;
    if (tabsExperimentEnabled) {
      if (tabId !== tabId) {
        if (null == items.find((id) => id.id === tabId)) {
          return false;
        } else if (null != _null) {
          let tmp5 = tabId === _null.tabId;
          if (tmp5) {
            let tmp8 = tabId === _null.openerId;
          } else {
            tmp8 = tabId === _null.openerId;
            if (tmp8) {
              tmp8 = tabId === _null.tabId;
            }
          }
          let tmp11 = !tmp8;
          if (tmp8) {
            if (tmp5) {
              tmp5 = !_null.survivesSwitchToOpener;
            }
            tmp11 = tmp5;
          }
          if (tmp11) {
            _null = null;
          }
        }
      }
    }
    return false;
  },
  CHANNEL_TABS_MOVE: function handleMoveTab(tabId) {
    tabId = tabId.tabId;
    if (tabsExperimentEnabled) {
      const findIndexResult = items.findIndex((id) => id.id === tabId);
      if (-1 === findIndexResult) {
        return false;
      } else {
        const length = items.filter((pinned) => pinned.pinned).length;
        if (items[findIndexResult].pinned) {
          items = [0, length - 1];
          let items1 = items;
        } else {
          items1 = [length, items.length - 1];
        }
        const tmp6 = _slicedToArray(items1, 2);
        const _Math = Math;
        const _Math2 = Math;
        const bound = Math.max(tmp6[0], Math.min(tmp, tmp6[1]));
        if (findIndexResult === bound) {
          return false;
        } else {
          const items2 = [];
          HermesBuiltin.arraySpread(items, 0);
          items2.splice(bound, 0, _slicedToArray(items2.splice(findIndexResult, 1), 1)[0]);
          items = items2;
        }
      }
    } else {
      return false;
    }
  },
  CHANNEL_TABS_SET_PINNED: function handleSetPinned(arg0) {
    ({ tabId: handleChannelSelect, pinned } = arg0);
    const found = items.find((id) => id.id === handleChannelSelect);
    if (tabsExperimentEnabled) {
      if (null != found) {
        if (found.pinned !== pinned) {
          const found1 = items.filter((id) => id.id !== found.id);
          const length = found1.filter((pinned) => pinned.pinned).length;
          items = [];
          const arraySpreadResult = HermesBuiltin.arraySpread(found1.slice(0, length), 0);
          const obj = {};
          const merged = Object.assign(found);
          obj.pinned = pinned;
          items[arraySpreadResult] = obj;
          HermesBuiltin.arraySpread(found1.slice(length), arraySpreadResult + 1);
        }
      }
    }
    return false;
  },
  CHANNEL_TABS_SAVE_SCROLL_POSITION: function handleSaveScrollPosition(key) {
    map.delete(key.key);
    const result = map.set(key, key.scrollTop);
    if (map.size > 200) {
      map.delete(map.keys().next().value);
      const iter = map.keys();
    }
    return false;
  },
  CHANNEL_TABS_BACK: (arg0) => {
    let found = value.find((id) => id.id === tabId);
    let hasItem = null != found;
    if (hasItem) {
      hasItem = set.has(found.id);
    }
    if (!hasItem) {
      return false !== tmp || hasItem;
    } else {
      if ("route" !== found.kind) {
        set.delete(found.id);
        let flag = "channel" === found.kind;
        if (flag) {
          flag = !isStaticChannelRoute(found.channelId);
        }
        if (flag) {
          const channelId = found.channelId;
          closure_2_28.track(channelId);
          closure_2_29();
          closure_23 = closure_23.filter((channelId) => channelId.channelId !== channelId);
          flag = true;
        }
      }
      found = set.add(found.id);
      flag = false;
    }
    tmp = handleChannelSelect(arg0);
  },
  CHANNEL_TABS_FORWARD: (arg0) => {
    let found = value.find((id) => id.id === tabId);
    let hasItem = null != found;
    if (hasItem) {
      hasItem = set.has(found.id);
    }
    if (!hasItem) {
      return false !== tmp || hasItem;
    } else {
      if ("route" !== found.kind) {
        set.delete(found.id);
        let flag = "channel" === found.kind;
        if (flag) {
          flag = !isStaticChannelRoute(found.channelId);
        }
        if (flag) {
          const channelId = found.channelId;
          closure_2_28.track(channelId);
          closure_2_29();
          closure_23 = closure_23.filter((channelId) => channelId.channelId !== channelId);
          flag = true;
        }
      }
      found = set.add(found.id);
      flag = false;
    }
    tmp = handleChannelSelect(arg0);
  },
  CHANNEL_TABS_NAVIGATE_ROUTE: (arg0) => {
    let found = value.find((id) => id.id === tabId);
    let hasItem = null != found;
    if (hasItem) {
      hasItem = set.has(found.id);
    }
    if (!hasItem) {
      return false !== tmp || hasItem;
    } else {
      if ("route" !== found.kind) {
        set.delete(found.id);
        let flag = "channel" === found.kind;
        if (flag) {
          flag = !isStaticChannelRoute(found.channelId);
        }
        if (flag) {
          const channelId = found.channelId;
          closure_2_28.track(channelId);
          closure_2_29();
          closure_23 = closure_23.filter((channelId) => channelId.channelId !== channelId);
          flag = true;
        }
      }
      found = set.add(found.id);
      flag = false;
    }
    tmp = handleChannelSelect(arg0);
  },
  CHANNEL_SELECT: (arg0) => {
    let found = value.find((id) => id.id === tabId);
    let hasItem = null != found;
    if (hasItem) {
      hasItem = set.has(found.id);
    }
    if (!hasItem) {
      return false !== tmp || hasItem;
    } else {
      if ("route" !== found.kind) {
        set.delete(found.id);
        let flag = "channel" === found.kind;
        if (flag) {
          flag = !isStaticChannelRoute(found.channelId);
        }
        if (flag) {
          const channelId = found.channelId;
          closure_2_28.track(channelId);
          closure_2_29();
          closure_23 = closure_23.filter((channelId) => channelId.channelId !== channelId);
          flag = true;
        }
      }
      found = set.add(found.id);
      flag = false;
    }
    tmp = handleChannelSelect(arg0);
  },
  CHANNEL_DELETE: handleChannelDelete,
  CONNECTION_OPEN: function handleConnectionOpen() {
    c20 = true;
    const id = AuthenticationStore.getId();
    if (id !== c39) {
      loadTabsForUser(id);
    }
    tabsExperimentEnabled = handleChannelSelect(13865).getTabsExperimentEnabled(
      "ChannelTabsStore.handleConnectionOpen",
    );
    let flag = tabsExperimentEnabled !== tabsExperimentEnabled;
    if (flag) {
      if (tabsExperimentEnabled) {
        tabsExperimentEnabled = c20;
      }
      flag = true;
      if (tabsExperimentEnabled) {
        initializeTabs();
        flag = true;
      }
    }
    let tmp8 = flag;
    if (!tmp8) {
      let tmp9 = tabsExperimentEnabled;
      if (tabsExperimentEnabled) {
        tmp9 = initializeTabs();
      }
      if (!tmp9) {
        tmp9 = tmp2;
      }
      tmp8 = tmp9;
    }
    return tmp8;
  },
  THREAD_DELETE: handleChannelDelete,
  LOGOUT: function handleLogout(isSwitchingAccount) {
    loadTabsForUser(null);
    if (tmp3) {
      if (c39 in dependencyMap) {
        items = [c39];
        dependencyMap = _objectWithoutProperties(dependencyMap, items.map(_toPropertyKey));
      }
    }
    tmp3 = true !== isSwitchingAccount.isSwitchingAccount && null != c39;
  },
  MULTI_ACCOUNT_REMOVE_ACCOUNT(userId) {
    userId = userId.userId;
    let flag = false;
    if (userId in dependencyMap) {
      items = [userId];
      dependencyMap = _objectWithoutProperties(dependencyMap, items.map(_toPropertyKey));
      flag = true;
    }
    return flag;
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/tabs/ChannelTabsStore.tsx");

export default channelTabsStore;
