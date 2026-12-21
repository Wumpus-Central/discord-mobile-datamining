// discord_app/modules/tabs/ChannelTabsActionCreators.tsx
import DispatcherDefault from "../../Dispatcher.tsx";
import router_utils from "../routing/router_utils.tsx";
import FavoritesUtils from "../favorites/FavoritesUtils.tsx";
import AppAnalyticsUtilsDefault from "../app_analytics/AppAnalyticsUtils.tsx";
import transitionToChannel from "../routing/transitionToChannel.tsx";
import ChannelRTCActionCreatorsDefault from "../../actions/ChannelRTCActionCreators.tsx";
import ChannelTabRoutes from "ChannelTabRoutes.tsx";
import TabsExperiment from "TabsExperiment.tsx";
import ChannelStore from "../../stores/ChannelStore.tsx";
import ReadStateStore from "../../stores/ReadStateStore.tsx";
import RelationshipStore from "../../stores/RelationshipStore.tsx";
import SelectedChannelStore from "../../stores/SelectedChannelStore.tsx";
import TypingStore from "../../stores/TypingStore.tsx";
import UserGuildSettingsStore from "../../stores/UserGuildSettingsStore.tsx";
import UserStore from "../../stores/UserStore.tsx";
import ChannelTabsStore from "ChannelTabsStore.tsx";

const require = globalThis.__r;

require = fn;
function navigateTabToChannel(channelId, guildId, arg2) {
  obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.openVoiceChat;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = obj.isTabSwitch;
  if (flag2 === undefined) {
    flag2 = false;
  }
  const transitionExtras = obj.transitionExtras;
  const channel = ChannelStore.getChannel(channelId);
  if (flag) {
    flag = !flag2;
  }
  if (flag) {
    flag = null != channel;
  }
  if (flag) {
    flag = channel.isGuildVocal();
  }
  if (flag) {
    ChannelRTCActionCreatorsDefault.updateChatOpen(channelId, true);
  }
  let tmp5 = transitionExtras;
  if (flag2) {
    const obj2 = {};
    const merged = Object.assign(transitionExtras);
    state = undefined;
    if (transitionExtras != null) {
      state = transitionExtras.state;
    }
    const obj4 = {};
    const merged1 = Object.assign(state);
    obj4.restoreSavedScroll = true;
    obj2.state = obj4;
    tmp5 = obj2;
  }
  if (null != guildId) {
    const obj5 = { openChannel: true };
    const obj7 = router_utils;
    const merged2 = Object.assign(tmp5);
    obj7.transitionTo(application_id.CHANNEL(guildId, channelId), obj5);
    const CHANNELResult = application_id.CHANNEL(guildId, channelId);
  } else {
    transitionToChannel.transitionToChannel(channelId, tmp5);
  }
}
function navigateToTabLocation(activeTab, arg1) {
  obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  if ("route" === activeTab.kind) {
    const isTabSwitch = obj.isTabSwitch;
    const transitionExtras = obj.transitionExtras;
    let tmp6 = transitionExtras;
    if (tmp3) {
      const obj3 = {};
      const merged = Object.assign(transitionExtras);
      state = undefined;
      if (transitionExtras != null) {
        state = transitionExtras.state;
      }
      const obj4 = {};
      const merged1 = Object.assign(state);
      obj4.restoreSavedScroll = true;
      obj3.state = obj4;
      tmp6 = obj3;
    }
    router_utils.transitionTo(activeTab.routePath, tmp6);
    tmp3 = undefined !== isTabSwitch && isTabSwitch;
  } else {
    navigateTabToChannel(activeTab.channelId, activeTab.guildId, obj);
  }
}
function getTabProperties(nextResult) {
  const tabs = ChannelTabsStore.getTabs();
  obj = {
    tab_kind: nextResult.kind,
    tab_route: null,
    channel_id: null,
    guild_id: null,
    tab_count: null,
    pinned_tab_count: null,
  };
  let channelTabPageName = null;
  if ("route" === nextResult.kind) {
    channelTabPageName = ChannelTabRoutes.getChannelTabPageName(nextResult.routePath);
  }
  obj.tab_route = channelTabPageName;
  let channelId = null;
  if ("channel" === nextResult.kind) {
    channelId = nextResult.channelId;
  }
  obj.channel_id = channelId;
  let guildId = null;
  if ("channel" === nextResult.kind) {
    guildId = null;
    if (!obj3.isFavoritesGuildId(nextResult.guildId)) {
      guildId = nextResult.guildId;
    }
    obj3 = FavoritesUtils;
  }
  obj.guild_id = guildId;
  obj.tab_count = tabs.length;
  obj.pinned_tab_count = tabs.filter((pinned) => pinned.pinned).length;
  return obj;
}
function getTabClickActivity(kind) {
  if ("channel" !== kind.kind) {
    return { mention_count: 0, had_unread_dot: false, had_typing_indicator: false };
  } else {
    const mentionCount = ReadStateStore.getMentionCount(kind.channelId);
    let hasUnreadResult = 0 === mentionCount;
    let tmp9 = hasUnreadResult;
    const result = UserGuildSettingsStore.isGuildOrCategoryOrChannelMuted(kind.guildId, kind.channelId);
    if (hasUnreadResult) {
      const currentUser = UserStore.getCurrentUser();
      if (currentUser != null) {
        const id = currentUser.id;
      }
      let flag = false;
      const keys = Object.keys();
      if (keys !== undefined) {
        flag = false;
        while (keys[tmp] !== undefined) {
          let user = UserStore.getUser(tmp7);
          if (null == user) {
            continue;
          } else {
            if (user.id === id) {
              continue;
            } else {
              flag = true;
              if (!RelationshipStore.isBlockedOrIgnored(user.id)) {
                break;
              }
            }
            continue;
          }
          continue;
        }
      }
      tmp9 = flag;
    }
    obj = { mention_count: mentionCount, had_unread_dot: null, had_typing_indicator: null };
    if (hasUnreadResult) {
      hasUnreadResult = !tmp9;
    }
    if (hasUnreadResult) {
      hasUnreadResult = !result;
    }
    if (hasUnreadResult) {
      hasUnreadResult = ReadStateStore.hasUnread(kind.channelId);
    }
    obj.had_unread_dot = hasUnreadResult;
    obj.had_typing_indicator = tmp9;
    return obj;
  }
}
function trackChannelTabOpened(activeTab, arg1) {
  ({ method, newTabPickerSelection } = arg1);
  ({ isNewTab, focused } = arg1);
  if (newTabPickerSelection === undefined) {
    newTabPickerSelection = null;
  }
  const tabs = ChannelTabsStore.getTabs();
  obj = { friends: 0, shop: 0, quests: 0, nitro: 0, conjure: 0, other: 0 };
  const iter = tabs[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    if ("route" === nextResult.kind) {
      let obj3 = ChannelTabRoutes;
      let channelTabPageName = obj3.getChannelTabPageName(tmp2.routePath);
      obj[channelTabPageName] = obj[channelTabPageName] + 1;
    }
    continue;
  }
  const obj2 = {};
  const merged = Object.assign(getTabProperties(activeTab));
  obj2.method = method;
  obj2.is_new_tab = isNewTab;
  obj2.focused = focused;
  obj2.tab_index = tabs.findIndex((id) => id.id === activeTab.id);
  obj2.is_pinned = activeTab.pinned;
  ({
    friends: obj5.friends_tab_count,
    shop: obj5.shop_tab_count,
    quests: obj5.quests_tab_count,
    nitro: obj5.nitro_tab_count,
    conjure: obj5.conjure_tab_count,
    other: obj5.other_page_tab_count,
  } = obj);
  let section;
  if (newTabPickerSelection != null) {
    section = newTabPickerSelection.section;
  }
  if (section == null) {
    section = null;
  }
  obj2.new_tab_section = section;
  let resultIndex;
  if (newTabPickerSelection != null) {
    resultIndex = newTabPickerSelection.resultIndex;
  }
  if (resultIndex == null) {
    resultIndex = null;
  }
  obj2.new_tab_result_index = resultIndex;
  if ("tab_click" === method) {
    let obj6 = getTabClickActivity(activeTab);
  } else {
    obj6 = { mention_count: null, had_unread_dot: null, had_typing_indicator: null };
  }
  const merged1 = Object.assign(obj6);
  AppAnalyticsUtilsDefault.trackWithMetadata(constants.CHANNEL_TAB_OPENED, obj2);
}
function dispatchOpenTab(location, reopen_closed_tab) {
  let tmp = prop;
  if (prop === undefined) {
    tmp = null;
  }
  let tabs2;
  if (null == ChannelTabsStore.getActiveTab()) {
    const _location = location.location;
    const obj2 = {};
    if ("route" === _location.kind) {
      const isTabSwitch = obj2.isTabSwitch;
      const transitionExtras = obj2.transitionExtras;
      let tmp11 = transitionExtras;
      if (tmp8) {
        const obj3 = {};
        const merged = Object.assign(transitionExtras);
        state = undefined;
        if (transitionExtras != null) {
          state = transitionExtras.state;
        }
        const obj5 = {};
        const merged1 = Object.assign(state);
        obj5.restoreSavedScroll = true;
        obj3.state = obj5;
        tmp11 = obj3;
      }
      router_utils.transitionTo(_location.routePath, tmp11);
      tmp8 = undefined !== isTabSwitch && isTabSwitch;
    } else {
      navigateTabToChannel(_location.channelId, _location.guildId, obj2);
    }
    return null;
  } else {
    tabs2 = ChannelTabsStore.getTabs();
    DispatcherDefault.dispatch(location);
    const tabs = ChannelTabsStore.getTabs();
    const found = tabs.find((item) => !closure_0.includes(item));
    let tmp5 = null;
    if (null != found) {
      const obj6 = {
        method: reopen_closed_tab,
        isNewTab: true,
        focused: ChannelTabsStore.getActiveTabId() === found.id,
        newTabPickerSelection: tmp,
      };
      trackChannelTabOpened(found, obj6);
      tmp5 = found;
    }
    return tmp5;
  }
}
function selectChannelTab(id, keyboard_cycle, arg2) {
  closure_0 = id;
  obj = arg2;
  if (arg2 === undefined) {
    obj = closure_13;
  }
  const tabs = ChannelTabsStore.getTabs();
  const found = tabs.find((id) => id.id === closure_0);
  if (tmp2) {
    const obj4 = { type: "CHANNEL_TABS_SET_ACTIVE", tabId: found.id };
    DispatcherDefault.dispatch(obj4);
    const obj5 = { method: keyboard_cycle, isNewTab: false, focused: true };
    trackChannelTabOpened(found, obj5);
    if (obj === undefined) {
      obj = {};
    }
    if ("route" === found.kind) {
      const isTabSwitch = obj.isTabSwitch;
      const transitionExtras = obj.transitionExtras;
      let tmp13 = transitionExtras;
      if (tmp11) {
        const obj7 = {};
        const merged = Object.assign(transitionExtras);
        state = undefined;
        if (transitionExtras != null) {
          state = transitionExtras.state;
        }
        const obj8 = {};
        const merged1 = Object.assign(state);
        obj8.restoreSavedScroll = true;
        obj7.state = obj8;
        tmp13 = obj7;
      }
      router_utils.transitionTo(found.routePath, tmp13);
      tmp11 = undefined !== isTabSwitch && isTabSwitch;
    } else {
      navigateTabToChannel(found.channelId, found.guildId, obj);
    }
  }
  tmp2 = null != found && ChannelTabsStore.getActiveTabId() !== id;
}
function trackChannelTabPinToggled(found1, source) {
  const tabs = ChannelTabsStore.getTabs();
  const obj2 = {
    tab_kind: found1.kind,
    tab_route: null,
    channel_id: null,
    guild_id: null,
    tab_count: null,
    pinned_tab_count: null,
  };
  let channelTabPageName = null;
  if ("route" === found1.kind) {
    channelTabPageName = ChannelTabRoutes.getChannelTabPageName(found1.routePath);
  }
  obj2.tab_route = channelTabPageName;
  let channelId = null;
  if ("channel" === found1.kind) {
    channelId = found1.channelId;
  }
  obj2.channel_id = channelId;
  let guildId = null;
  if ("channel" === found1.kind) {
    guildId = null;
    if (!obj4.isFavoritesGuildId(found1.guildId)) {
      guildId = found1.guildId;
    }
    obj4 = FavoritesUtils;
  }
  const obj5 = {};
  obj2.guild_id = guildId;
  obj2.tab_count = tabs.length;
  obj2.pinned_tab_count = tabs.filter((pinned) => pinned.pinned).length;
  const merged = Object.assign(obj2);
  obj5.source = source;
  obj5.pinned = found1.pinned;
  AppAnalyticsUtilsDefault.trackWithMetadata(constants.CHANNEL_TAB_PIN_TOGGLED, obj5);
}
const Constants = fn(1071);
({ AnalyticEvents: closure_11, Routes: closure_12 } = Constants);
let closure_13 = { isTabSwitch: true };
const TabHistoryNavResult = { Passthrough: "passthrough", Noop: "noop", Navigated: "navigated" };
const size = fn(2);
let result = size.fileFinishedImporting("modules/tabs/ChannelTabsActionCreators.tsx");

export function showCallViewOnJoin(id) {
  let tabsExperimentEnabled = TabsExperiment.getTabsExperimentEnabled("showCallViewOnJoin");
  if (tabsExperimentEnabled) {
    const channel = ChannelStore.getChannel(id);
    let isGuildVocalResult;
    if (channel != null) {
      isGuildVocalResult = channel.isGuildVocal();
    }
    tabsExperimentEnabled = true === isGuildVocalResult;
  }
  if (tabsExperimentEnabled) {
    ChannelRTCActionCreatorsDefault.updateChatOpen(id, false);
  }
}
export { trackChannelTabOpened };
export function openChannelTab(channelId, guildId, reopen_closed_tab) {
  let activeTabId = arg3;
  if (arg3 === undefined) {
    activeTabId = ChannelTabsStore.getActiveTabId();
  }
  const location = { kind: "channel", channelId, guildId };
  if (activeTabId === undefined) {
    activeTabId = ChannelTabsStore.getActiveTabId();
  }
  dispatchOpenTab(
    { type: "CHANNEL_TABS_OPEN", location, background: true, sourceTabId: activeTabId },
    reopen_closed_tab,
  );
}
export function openTabInBackground(location, reopen_closed_tab) {
  let activeTabId = arg2;
  if (arg2 === undefined) {
    activeTabId = ChannelTabsStore.getActiveTabId();
  }
  dispatchOpenTab(
    { type: "CHANNEL_TABS_OPEN", location, background: true, sourceTabId: activeTabId },
    reopen_closed_tab,
  );
  obj = { type: "CHANNEL_TABS_OPEN", location, background: true, sourceTabId: activeTabId };
}
export function openChannelTabActive(id, guildId, reopen_closed_tab, arg3) {
  obj = arg3;
  if (arg3 === undefined) {
    obj = {};
  }
  let sourceTabId = obj.sourceTabId;
  if (sourceTabId === undefined) {
    sourceTabId = ChannelTabsStore.getActiveTabId();
  }
  let prop = obj.newTabPickerSelection;
  if (prop === undefined) {
    prop = null;
  }
  let tmp3 =
    null !=
    dispatchOpenTab(
      { type: "CHANNEL_TABS_OPEN", location: { kind: "channel", channelId: id, guildId }, sourceTabId },
      reopen_closed_tab,
      prop,
    );
  if (tmp3) {
    tmp3 = SelectedChannelStore.getCurrentlySelectedChannelId() !== id;
  }
  if (tmp3) {
    navigateTabToChannel(id, guildId);
  }
  const obj2 = { type: "CHANNEL_TABS_OPEN", location: { kind: "channel", channelId: id, guildId }, sourceTabId };
}
export function openTabWithoutHistory(tabLocationForPath, reopen_closed_tab) {
  let tmp = prop;
  if (prop === undefined) {
    tmp = null;
  }
  return (
    null !=
    dispatchOpenTab(
      { type: "CHANNEL_TABS_OPEN", location: tabLocationForPath, sourceTabId: null },
      reopen_closed_tab,
      tmp,
    )
  );
}
export function reopenClosedChannelTab() {
  const first = ChannelTabsStore.getRecentlyClosed()[0];
  let tmp2 = null != first;
  if (tmp2) {
    obj = { type: "CHANNEL_TABS_OPEN", location: null, index: null, pinned: null, sourceTabId: null };
    ({ location: obj.location, index: obj.index, pinned: obj.pinned } = first);
    tmp2 = null != dispatchOpenTab(obj, "reopen_closed_tab");
  }
  if (tmp2) {
    const _location = first.location;
    const obj2 = {};
    if ("route" === _location.kind) {
      const isTabSwitch = obj2.isTabSwitch;
      const transitionExtras = obj2.transitionExtras;
      let tmp9 = transitionExtras;
      if (tmp6) {
        const obj4 = {};
        const merged = Object.assign(transitionExtras);
        state = undefined;
        if (transitionExtras != null) {
          state = transitionExtras.state;
        }
        const obj5 = {};
        const merged1 = Object.assign(state);
        obj5.restoreSavedScroll = true;
        obj4.state = obj5;
        tmp9 = obj4;
      }
      router_utils.transitionTo(_location.routePath, tmp9);
      tmp6 = undefined !== isTabSwitch && isTabSwitch;
    } else {
      navigateTabToChannel(_location.channelId, _location.guildId, obj2);
    }
  }
}
export function openFriendsTabActive(reopen_closed_tab) {
  obj = { type: "CHANNEL_TABS_OPEN", location: ChannelTabRoutes.getFriendsTabLocation() };
  let tmp3 = null != dispatchOpenTab(obj, reopen_closed_tab);
  if (tmp3) {
    tmp3 = router_utils.getHistory().location.pathname !== application_id.FRIENDS;
    const tmpResult = router_utils;
  }
  if (tmp3) {
    router_utils.transitionTo(application_id.FRIENDS);
    const tmpResult2 = router_utils;
  }
}
export function navigateToRoute(routePath, routeLabel, replace) {
  const activeTabId = ChannelTabsStore.getActiveTabId();
  const tabs = ChannelTabsStore.getTabs();
  DispatcherDefault.dispatch({ type: "CHANNEL_TABS_NAVIGATE_ROUTE", routePath, routeLabel, replace });
  const activeTab = ChannelTabsStore.getActiveTab();
  obj = { type: "CHANNEL_TABS_NAVIGATE_ROUTE", routePath, routeLabel, replace };
  if (!tmp4) {
    trackChannelTabOpened(activeTab, { method: "page_navigation", isNewTab: true, focused: true });
  }
  tmp4 = null == activeTabId || null == activeTab || tabs.some((id) => id.id === activeTab.id);
}
export { TabHistoryNavResult };
export function navigateActiveTabHistory(arg0) {
  obj = require("TabsExperiment");
  if (obj.getTabsExperimentEnabled("navigateActiveTabHistory")) {
    const activeTab = ChannelTabsStore.getActiveTab();
    if (null == activeTab) {
      return obj.Passthrough;
    } else {
      const sum = activeTab.index + arg0;
      if (sum >= 0) {
        if (sum < activeTab.entries.length) {
          _require = tmp30;
          if ("route" === activeTab.entries[sum].kind) {
            let fn = function c() {
              obj = closure_13;
              if (closure_13 === undefined) {
                obj = {};
              }
              if ("route" === closure_0.kind) {
                const isTabSwitch = obj.isTabSwitch;
                const transitionExtras = obj.transitionExtras;
                let tmp7 = transitionExtras;
                if (tmp4) {
                  const obj3 = {};
                  const merged = Object.assign(transitionExtras);
                  state = undefined;
                  if (transitionExtras != null) {
                    state = transitionExtras.state;
                  }
                  const obj4 = {};
                  const merged1 = Object.assign(state);
                  obj4.restoreSavedScroll = true;
                  obj3.state = obj4;
                  tmp7 = obj3;
                }
                router_utils.transitionTo(closure_0.routePath, tmp7);
                tmp4 = undefined !== isTabSwitch && isTabSwitch;
              } else {
                navigateTabToChannel(closure_0.channelId, closure_0.guildId, obj);
              }
            };
          } else if (null != ChannelStore.getChannel(tmp30.channelId)) {
            fn = function c() {
              navigateTabToChannel(closure_0.channelId, closure_0.guildId, closure_13);
            };
          } else if (null == tmp30.guildId) {
            return obj.Noop;
          } else {
            ({ guildId: importDefault, channelId: dependencyMap } = tmp30);
            fn = function c() {
              return router_utils.transitionTo(application_id.CHANNEL(importDefault, dependencyMap));
            };
          }
          const _window = window;
          let flag = false;
          if ("navigation" in window) {
            const _window2 = window;
            const currentEntry = navigation.currentEntry;
            let index;
            if (currentEntry != null) {
              index = currentEntry.index;
            }
            let tmp11 = null;
            if (null != index) {
              const tmp12 = navigation.entries()[index + arg0];
              let url;
              if (tmp12 != null) {
                url = tmp12.url;
              }
              tmp11 = url;
            }
            flag = false;
            if (null != tmp11) {
              const _URL = URL;
              const uRL = new URL(tmp11);
              ({ pathname, search, hash } = uRL);
              const _HermesInternal = HermesInternal;
              const tabLocationForPath = tmp(14171).getTabLocationForPath("" + pathname + search + hash);
              let isSameTabLocationResult = null != tabLocationForPath;
              if (isSameTabLocationResult) {
                isSameTabLocationResult = tmp(14171).isSameTabLocation(tabLocationForPath, tmp30);
                const tmpResult2 = tmp(14171);
              }
              flag = isSameTabLocationResult;
              const tmpResult = tmp(14171);
            }
          }
          if (!flag) {
            let str3 = "CHANNEL_TABS_FORWARD";
            if (-1 === arg0) {
              str3 = "CHANNEL_TABS_BACK";
            }
            let obj2 = { type: str3 };
            DispatcherDefault.dispatch(obj2);
            fn();
            return obj.Navigated;
          } else if (-1 === arg0) {
            let forward = tmp(1100).back;
          } else {
            forward = tmp(1100).forward;
          }
        }
      }
      return obj.Noop;
    }
  } else {
    return obj.Passthrough;
  }
}
export { selectChannelTab };
export function switchToOpenChannelTab(dMFromUserId, quick_switcher, transitionExtras) {
  closure_0 = dMFromUserId;
  if (obj.getTabsExperimentEnabled("switchToOpenChannelTab")) {
    const activeTab = ChannelTabsStore.getActiveTab();
    let kind;
    if (activeTab != null) {
      kind = activeTab.kind;
    }
    if ("channel" === kind) {
      if (activeTab.channelId === dMFromUserId) {
        return false;
      }
    }
    const tabs = ChannelTabsStore.getTabs();
    const found = tabs.find((kind) => {
      let tmp = "channel" === kind.kind;
      if (tmp) {
        tmp = kind.channelId === closure_0;
      }
      return tmp;
    });
    let flag2 = null != found;
    if (flag2) {
      const obj3 = { openVoiceChat: false, transitionExtras };
      selectChannelTab(found.id, quick_switcher, obj3);
      flag2 = true;
    }
    return flag2;
  } else {
    return false;
  }
  obj = TabsExperiment;
}
export function cycleChannelTab(arg0) {
  const tabs = ChannelTabsStore.getTabs();
  if (tabs.length > 1) {
    const findIndexResult = tabs.findIndex((id) => id.id === activeTabId.getActiveTabId());
    if (-1 !== findIndexResult) {
      selectChannelTab(tabs[(findIndexResult + arg0 + tabs.length) % tabs.length].id, "keyboard_cycle");
    }
  }
}
export function moveChannelTab(tabId, toIndex) {
  closure_0 = tabId;
  const tabs = ChannelTabsStore.getTabs();
  const findIndexResult = tabs.findIndex((id) => id.id === closure_0);
  DispatcherDefault.dispatch({ type: "CHANNEL_TABS_MOVE", tabId, toIndex });
  const tabs1 = ChannelTabsStore.getTabs();
  const findIndexResult1 = tabs1.findIndex((id) => id.id === closure_0);
  if (tmp6) {
    const tabs2 = ChannelTabsStore.getTabs();
    const obj4 = {
      tab_kind: tabs1[findIndexResult1].kind,
      tab_route: null,
      channel_id: null,
      guild_id: null,
      tab_count: null,
      pinned_tab_count: null,
    };
    let channelTabPageName = null;
    if ("route" === tabs1[findIndexResult1].kind) {
      channelTabPageName = ChannelTabRoutes.getChannelTabPageName(tmp8.routePath);
    }
    obj4.tab_route = channelTabPageName;
    let channelId = null;
    if ("channel" === tabs1[findIndexResult1].kind) {
      channelId = tmp8.channelId;
    }
    obj4.channel_id = channelId;
    let guildId = null;
    if ("channel" === tabs1[findIndexResult1].kind) {
      guildId = null;
      if (!obj9.isFavoritesGuildId(tmp8.guildId)) {
        guildId = tmp8.guildId;
      }
      obj9 = FavoritesUtils;
    }
    const obj5 = {};
    obj4.guild_id = guildId;
    obj4.tab_count = tabs2.length;
    obj4.pinned_tab_count = tabs2.filter((pinned) => pinned.pinned).length;
    const merged = Object.assign(obj4);
    obj5.from_index = findIndexResult;
    obj5.to_index = findIndexResult1;
    obj5.is_pinned = tabs1[findIndexResult1].pinned;
    AppAnalyticsUtilsDefault.trackWithMetadata(constants.CHANNEL_TAB_REORDERED, obj5);
    const tmp2Result = AppAnalyticsUtilsDefault;
  }
  const obj2 = { type: "CHANNEL_TABS_MOVE", tabId, toIndex };
  tmp6 = -1 !== findIndexResult && -1 !== findIndexResult1 && findIndexResult1 !== findIndexResult;
}
export function saveTabScrollPosition(key, scrollTop) {
  DispatcherDefault.dispatch({ type: "CHANNEL_TABS_SAVE_SCROLL_POSITION", key, scrollTop });
}
export function setChannelTabPinned(tabId, pinned, source) {
  closure_0 = tabId;
  const tabs = ChannelTabsStore.getTabs();
  const found = tabs.find((id) => id.id === closure_0);
  pinned = undefined;
  if (found != null) {
    pinned = found.pinned;
  }
  DispatcherDefault.dispatch({ type: "CHANNEL_TABS_SET_PINNED", tabId, pinned });
  const tabs1 = ChannelTabsStore.getTabs();
  const found1 = tabs1.find((id) => id.id === closure_0);
  if (tmp5) {
    trackChannelTabPinToggled(found1, source);
  }
  const obj3 = { type: "CHANNEL_TABS_SET_PINNED", tabId, pinned };
  tmp5 = null != found1 && pinned !== found1.pinned;
}
export { trackChannelTabPinToggled };
export function closeChannelTab(tabId, source) {
  closure_0 = tabId;
  const tabs = ChannelTabsStore.getTabs();
  const found = tabs.find((id) => id.id === closure_0);
  if (null != found) {
    const tmp29 = ChannelTabsStore.getActiveTabId() === tabId;
    const obj2 = { type: "CHANNEL_TABS_CLOSE", tabId };
    DispatcherDefault.dispatch(obj2);
    const tabs1 = ChannelTabsStore.getTabs();
    const someResult = tabs1.some((id) => id.id === closure_0);
    if (!someResult) {
      const tabs2 = ChannelTabsStore.getTabs();
      const obj3 = {
        tab_kind: found.kind,
        tab_route: null,
        channel_id: null,
        guild_id: null,
        tab_count: null,
        pinned_tab_count: null,
      };
      let channelTabPageName = null;
      if ("route" === found.kind) {
        channelTabPageName = ChannelTabRoutes.getChannelTabPageName(found.routePath);
      }
      obj3.tab_route = channelTabPageName;
      let channelId = null;
      if ("channel" === found.kind) {
        channelId = found.channelId;
      }
      obj3.channel_id = channelId;
      let guildId = null;
      if ("channel" === found.kind) {
        guildId = null;
        if (!obj5.isFavoritesGuildId(found.guildId)) {
          guildId = found.guildId;
        }
        obj5 = FavoritesUtils;
      }
      const obj6 = {};
      obj3.guild_id = guildId;
      obj3.tab_count = tabs2.length;
      obj3.pinned_tab_count = tabs2.filter((pinned) => pinned.pinned).length;
      const merged = Object.assign(obj3);
      obj6.source = source;
      obj6.was_active = tmp29;
      obj6.was_pinned = found.pinned;
      obj6.closed_count = 1;
      AppAnalyticsUtilsDefault.trackWithMetadata(constants.CHANNEL_TAB_CLOSED, obj6);
      const tmp30Result = AppAnalyticsUtilsDefault;
    }
    if (tmp29) {
      const activeTab = ChannelTabsStore.getActiveTab();
      if (null != activeTab) {
        if (!someResult) {
          trackChannelTabOpened(activeTab, { method: "close", isNewTab: false, focused: true });
        }
        let obj7 = closure_13;
        if (closure_13 === undefined) {
          obj7 = {};
        }
        if ("route" === activeTab.kind) {
          const isTabSwitch = obj7.isTabSwitch;
          const transitionExtras = obj7.transitionExtras;
          let tmp20 = transitionExtras;
          if (tmp18) {
            const obj9 = {};
            const merged1 = Object.assign(transitionExtras);
            state = undefined;
            if (transitionExtras != null) {
              state = transitionExtras.state;
            }
            const obj10 = {};
            const merged2 = Object.assign(state);
            obj10.restoreSavedScroll = true;
            obj9.state = obj10;
            tmp20 = obj9;
          }
          router_utils.transitionTo(activeTab.routePath, tmp20);
          tmp18 = undefined !== isTabSwitch && isTabSwitch;
        } else {
          navigateTabToChannel(activeTab.channelId, activeTab.guildId, obj7);
        }
      }
    }
  }
}
export function closeOtherChannelTabs(tabId, mode) {
  const otherTabsToClose = ChannelTabsStore.getOtherTabsToClose(tabId, mode);
  if (0 !== otherTabsToClose.length) {
    const activeTabId = ChannelTabsStore.getActiveTabId();
    const obj3 = { type: "CHANNEL_TABS_CLOSE_OTHERS", tabId, mode };
    DispatcherDefault.dispatch(obj3);
    const iter = otherTabsToClose[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp4 = nextResult;
      let obj2 = AppAnalyticsUtilsDefault;
      let obj5 = {};
      let merged = Object.assign(getTabProperties(nextResult));
      let str = "close_right";
      if ("all" === mode) {
        str = "close_others";
      }
      obj5.source = str;
      obj5.was_active = tmp4.id === activeTabId;
      obj5.was_pinned = tmp4.pinned;
      obj5.closed_count = otherTabsToClose.length;
      let trackWithMetadataResult = obj2.trackWithMetadata(constants.CHANNEL_TAB_CLOSED, obj5);
      continue;
    }
    const activeTab = ChannelTabsStore.getActiveTab();
    if (tmp16) {
      trackChannelTabOpened(activeTab, { method: "close", isNewTab: false, focused: true });
      navigateToTabLocation(activeTab, closure_13);
    }
    tmp16 = null != activeTab && activeTab.id !== activeTabId;
  }
}
