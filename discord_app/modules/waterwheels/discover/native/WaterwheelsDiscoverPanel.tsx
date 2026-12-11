// discord_app/modules/waterwheels/discover/native/WaterwheelsDiscoverPanel.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import openUserSettings from "../../../user_settings/core/native/openUserSettings.tsx";
import WaterwheelsCardTypes from "../../cards/WaterwheelsCardTypes.tsx";
import useWaterwheelsDiscoverAnalytics from "useWaterwheelsDiscoverAnalytics.tsx";
import WaterwheelsDiscoverCardDefault from "WaterwheelsDiscoverCard.tsx";
import WaterwheelsDiscoverNavigation from "WaterwheelsDiscoverNavigation.tsx";
import WaterwheelsDiscoverStatusDefault from "WaterwheelsDiscoverStatus.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ApexExperimentStore from "../../../experiments/apex/ApexExperimentStore.tsx";
import ICYMIStore from "../../../icymi/ICYMIStore.tsx";
import AuthenticationStore from "../../../../stores/AuthenticationStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";
import InterestPickerSessionStore from "../../interest/InterestPickerSessionStore.tsx";

require = fn;
function keyExtractor(key) {
  return key.key;
}
function getItemType(card) {
  if ("post" !== card.card.layout.type) {
    let str = card.card.layout.type;
  } else {
    str = "connection_post";
  }
  return str;
}
function WaterwheelsDiscoverFeed(enabled) {
  enabled = enabled.enabled;
  _require = undefined;
  dependencyMap = undefined;
  trackAction = undefined;
  c6 = undefined;
  let ref;
  let callback1;
  let callback2;
  let callback3;
  let callback4;
  const tmp = closure_21();
  const youBarTotalHeight = require("useYouBarTotalHeight").useYouBarTotalHeight();
  _require = youBarTotalHeight;
  let obj = require("useYouBarTotalHeight");
  let waterwheelsActions = require("useWaterwheelsActions").useWaterwheelsActions();
  let obj2 = require("useWaterwheelsActions");
  [tmp7, c2] = trackAction.useState(false);
  asyncGeneratorStep = trackAction.useRef(false);
  _slicedToArray = trackAction.useRef(null);
  const effect = trackAction.useEffect(
    () => () => {
      const current = ref.current;
      let currentResult;
      if (current != null) {
        currentResult = current();
      }
      return currentResult;
    },
    [],
  );
  const callback = trackAction.useCallback(
    asyncGeneratorStep(async () => {
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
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
          if (0 === v2) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              let obj4 = { value, done: true };
              return obj4;
            } else {
              closure_0 = tmp3;
              if (!ref.current) {
                if (!pickerOpen.isPickerOpen()) {
                  ref.current = true;
                  tmp40(true);
                  if (obj3.hasDiscoverRequestInFlight()) {
                    ref.current = tmp30(tmp40[15]).subscribeDiscoverRequests(
                      ref(async () => {
                        if (c4 === 2) {
                          c4 = 3;
                          throw new TypeError("Generator functions may not be called on executing generators");
                        } else if (tmp6 === 3) {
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
                            let tmp7 = v2;
                            if (0 === v2) {
                              if (arg0 === 1) {
                                c4 = 3;
                                throw value;
                              } else if (arg0 === 2) {
                                c4 = 3;
                                const obj3 = { value, done: true };
                                return obj3;
                              } else {
                                closure_0 = tmp3;
                                tmp7 = tmp22;
                                if (obj7.hasDiscoverRequestInFlight()) {
                                  c4 = 3;
                                } else {
                                  const current = ref.current;
                                  if (current != null) {
                                    current();
                                  }
                                  ref.current = null;
                                  c3 = 1;
                                  let result = tmp34(tmp7[15]).hasDiscoverJoinSinceLoad();
                                  if (result) {
                                    result = "error" !== discoverSnapshot.getDiscoverSnapshot().status;
                                  }
                                  const tmp34Result = tmp34(tmp7[15]);
                                }
                                obj7 = v2(tmp22[15]);
                                v2 = 2;
                                c4 = 1;
                                const obj4 = {
                                  value: v2(tmp7[15]).fetchDehydrated({ isDiscoverPullRefresh: true }),
                                  done: false,
                                };
                                return obj4;
                              }
                            } else if (1 === tmp7) {
                              c3 = 0;
                              closure_128_3.current = false;
                              closure_128_2(false);
                              throw tmp22;
                            } else if (arg0 === 1) {
                              c4 = 3;
                              throw value;
                            } else if (arg0 === 2) {
                              c3 = 0;
                              closure_128_3.current = false;
                              closure_128_2(false);
                              c4 = 3;
                              const obj = { value, done: true };
                              return obj;
                            }
                            c3 = 0;
                            closure_128_3.current = false;
                            closure_128_2(false);
                          } catch (tmp22) {
                            if (tmp4 === c3) {
                              c4 = tmp2;
                              throw tmp22;
                            } else {
                              v2 = tmp;
                            }
                          }
                        }
                      }),
                    );
                    const tmp30Result = tmp30(tmp40[15]);
                  } else {
                    ref = 1;
                    discoverSnapshot = discoverSnapshot.getDiscoverSnapshot();
                    if ("success" === discoverSnapshot.status) {
                      if (tmp30Result3.shouldSkipDiscoverPullRefresh()) {
                        const promise = new Promise((arg0) => setTimeout(arg0, 400));
                        v2 = 3;
                        c4 = 1;
                        const obj5 = { value: promise, done: false };
                        return obj5;
                      }
                      tmp30Result3 = tmp30(tmp40[15]);
                    }
                    const obj6 = { isDiscoverPullRefresh: true, forceRefresh: "error" === discoverSnapshot.status };
                    v2 = 2;
                    c4 = 1;
                    let obj7 = { value: tmp30(tmp40[15]).fetchDehydrated(obj6), done: false };
                    return obj7;
                  }
                  obj3 = v2(tmp40[15]);
                }
              }
              c4 = 3;
            }
          } else if (1 === tmp7) {
            ref = 0;
            closure_128_3.current = false;
            closure_128_2(false);
            throw tmp40;
          } else {
            if (2 === tmp7) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              }
            } else if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              ref = 0;
              closure_128_3.current = false;
              closure_128_2(false);
              c4 = 3;
              let obj = { value, done: true };
              return obj;
            }
            ref = 0;
            closure_128_3.current = false;
            closure_128_2(false);
          }
          ref = 0;
          closure_128_3.current = false;
          closure_128_2(false);
          c4 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } catch (tmp40) {
          if (tmp4 === ref) {
            c4 = tmp2;
            throw tmp40;
          } else {
            v2 = tmp;
          }
        }
      }
    }),
    [],
  );
  const tmp6 = _slicedToArray(trackAction.useState(false), 2);
  const tmp9 = asyncGeneratorStep;
  ({ snapshot, entries, status, retry } = waterwheelsActions(18544)(enabled));
  let tmp14 = null;
  const tmp12 = waterwheelsActions(18544)(enabled);
  if (snapshot.hasSnapshot) {
    let str = snapshot.loadId;
    if (str == null) {
      str = "none";
    }
    tmp14 = str;
  }
  const tmp13Result = waterwheelsActions(18552)(tmp14, entries);
  ({ visible, visibilityInitialized, trackAction } = tmp13Result);
  ({ trackScroll: c6, viewabilityConfigCallbackPairs } = tmp13Result);
  ref = obj3.useRef(false);
  const tmp13 = waterwheelsActions(18552);
  const waterwheelsDiscoverInitialRequest = require("useWaterwheelsDiscoverFeed").useWaterwheelsDiscoverInitialRequest(
    enabled,
    visible,
    snapshot,
  );
  _require = tmp9((arg0, arg1, arg2) => {
    closure_0 = arg0;
    closure_1 = arg1;
    dependencyMap = arg2;
    c7 = 0;
    c8 = 0;
    c6 = 0;
    return (function* (arg0, value, arg2) {
      if (c8 === 2) {
        c8 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp8 === 3) {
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
          c8 = 2;
          if (0 === c7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_4 = tmp4;
              closure_3 = tmp6;
              closure_131_0 = closure_0;
              closure_131_1 = closure_1;
              closure_131_2 = undefined;
              c6 = 1;
              closure_131_2 = tmp35(closure_0, closure_1, closure_2);
              c6 = 0;
            }
          } else if (1 === tmp9) {
            c6 = 0;
          } else if (2 === tmp9) {
            c6 = 0;
            if (closure_131_2 != null) {
              closure_131_2.dispose();
            }
            throw tmp35;
          } else {
            if (3 === tmp9) {
              c6 = 2;
            } else {
              if (4 === tmp9) {
                if (arg0 === 1) {
                  c8 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c6 = 0;
                  if (closure_131_2 != null) {
                    closure_131_2.dispose();
                  }
                  c8 = 3;
                  const obj7 = { value, done: true };
                  return obj7;
                }
              } else if (arg0 === 1) {
                c8 = 3;
                throw value;
              } else if (arg0 === 2) {
                c6 = 0;
                if (closure_131_2 != null) {
                  closure_131_2.dispose();
                }
                c8 = 3;
                const obj8 = { value, done: true };
                return obj8;
              }
              c6 = 2;
            }
            c6 = 0;
            if (closure_131_2 != null) {
              closure_131_2.dispose();
            }
            c8 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
          c6 = 3;
          if (closure_131_1.type === closure_0(8996).WaterwheelsActionType.OPEN_GAME) {
            c7 = 4;
            c8 = 1;
            const obj10 = {
              value: closure_0(18540).openWaterwheelsGame(closure_131_1.value.game_id, {
                hideClaim: true,
                hideLinks: true,
              }),
              done: false,
            };
            return obj10;
          } else {
            let onJoinSettled;
            if (closure_131_2 != null) {
              onJoinSettled = closure_131_2.onJoinSettled;
            }
            const obj11 = { source: constants.WATERWHEELS_DISCOVER, loadId: closure_131_0.loadId };
            c7 = 5;
            c8 = 1;
            const obj12 = { value: closure_1(closure_131_1, onJoinSettled, obj11), done: false };
            return obj12;
          }
        } catch (tmp35) {
          if (tmp5 === c6) {
            c8 = tmp3;
            throw tmp35;
          } else if (tmp2 === tmp37) {
            c7 = tmp2;
          } else if (tmp === tmp37) {
            c7 = tmp;
          } else {
            c7 = tmp3;
          }
        }
      }
    })();
  });
  items = [waterwheelsActions, trackAction];
  callback1 = obj3.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items);
  const items1 = [callback1, trackAction];
  callback2 = obj3.useCallback((dependencyMap, guildId) => {
    closure_0 = dependencyMap;
    try {
      let obj = { type: "guild_profile", guildId: guildId.guildId };
      trackAction(dependencyMap, obj, "identity");
      sum = sum + 1;
      const text = `WaterwheelsDiscoverProfile:${tmp4}`;
      waterwheelsActions = text;
      const obj3 = { key: text, content: null };
      const obj5 = { guildId: null, guildName: null, footerAction: null };
      ({ guildId: obj4.guildId, name: obj4.guildName } = guildId);
      const obj2 = closure_0(_undefined[19]);
      const obj8 = {
        server: guildId,
        fullWidth: true,
        onAction: function handleSheetAction(type, arg1) {
          if (type.type === WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GUILD) {
            ActionSheetActionCreatorsDefault.hideActionSheet(text);
          }
          callback1(closure_0, type, arg1);
        },
      };
      obj5.footerAction = closure_1_15(closure_0(_undefined[21]).ServerActionButton, obj8);
      obj3.content = closure_1_15(waterwheelsActions(_undefined[20]), obj5);
      obj2.showActionSheet(obj3);
      const tmp10 = waterwheelsActions(_undefined[20]);
    } catch (err) {}
  }, items1);
  const items2 = [trackAction];
  callback3 = obj3.useCallback((dependencyMap, provider) => {
    try {
      const obj = { type: "connection_settings", provider };
      trackAction(dependencyMap, obj, "button");
      const obj3 = { screen: constants.CONNECTIONS };
      openUserSettings.openUserSettings(obj3);
    } catch (err) {}
  }, items2);
  const items3 = [trackAction];
  callback4 = obj3.useCallback((dependencyMap, gameId) => {
    try {
      const obj = { type: "add_game", gameId };
      trackAction(dependencyMap, obj, "button");
    } catch (err) {}
  }, items3);
  const items4 = [callback1, callback3, callback4, callback2];
  const items5 = [youBarTotalHeight];
  const callback5 = obj3.useCallback(
    (entry) =>
      colors(WaterwheelsDiscoverCardDefault, {
        entry: entry.item,
        onAction: callback1,
        onGameAdded: callback4,
        onProfileOpen: callback2,
        onConnectionOpen: callback3,
      }),
    items4,
  );
  const memo = obj3.useMemo(() => {
    const obj = { contentContainer: { flexGrow: 1, paddingBottom }, scrollIndicator: { bottom: paddingBottom } };
    return obj;
  }, items5);
  const items6 = [closure_15(waterwheelsActions(18573), { status })];
  let obj4 = { style: tmp.feed, children: null };
  let tmp28 = entries;
  if ("cards" !== status) {
    tmp28 = closure_19;
  }
  let obj5 = {
    data: tmp28,
    refreshControl: closure_15(c6, { refreshing: tmp7, onRefresh: callback, tintColor: tmp.refreshSpinner.color }),
    renderItem: callback5,
    keyExtractor,
    getItemType,
    ListHeaderComponent: null,
    ListEmptyComponent: null,
    contentContainerStyle: null,
    scrollIndicatorInsets: null,
    onScrollBeginDrag: null,
    onScrollEndDrag: null,
    onScroll: null,
    viewabilityConfigCallbackPairs: null,
    accessibilityLabel: null,
  };
  const items7 = [closure_15(waterwheelsActions(18599), {})];
  let tmp25Result = null;
  if ("cards" === status) {
    tmp25Result = null;
    if ("error" === snapshot.status) {
      let obj8 = { visible, visibilityInitialized, onRetry: retry, retryAfterAt: snapshot.retryAfterAt };
      tmp25Result = closure_15(tmp2(18600).WaterwheelsDiscoverRefreshError, obj8);
    }
  }
  items7[1] = tmp25Result;
  obj5.ListHeaderComponent = closure_17(closure_16, { children: items7 });
  let tmp25Result2 = null;
  if ("cards" !== status) {
    const obj9 = { status, visible, visibilityInitialized, onRetry: retry, retryAfterAt: snapshot.retryAfterAt };
    tmp25Result2 = closure_15(tmp11(18600), obj9);
  }
  obj5.ListEmptyComponent = tmp25Result2;
  ({ contentContainer: obj6.contentContainerStyle, scrollIndicator: obj6.scrollIndicatorInsets } = memo);
  obj5.onScrollBeginDrag = function onScrollBeginDrag() {
    closure_7.current = true;
    _undefined2();
  };
  obj5.onScrollEndDrag = function onScrollEndDrag() {
    closure_7.current = false;
  };
  obj5.onScroll = function onScroll() {
    if (ref.current) {
      _undefined2();
    }
  };
  obj5.viewabilityConfigCallbackPairs = viewabilityConfigCallbackPairs;
  const intl = tmp2(1113).intl;
  obj5.accessibilityLabel = intl.string(waterwheelsActions(2689)["EZRv/H"]);
  let str3 = "status";
  if ("cards" === status) {
    let loadId = snapshot.loadId;
    if (loadId == null) {
      loadId = WaterwheelsDiscoverPanel;
    }
    const _HermesInternal = HermesInternal;
    str3 = "cards:" + loadId;
  }
  let obj10 = { children: null };
  obj4.children = closure_15(
    require("../../../../../discord_common/js/packages/flash-list/index.js").FlashList,
    obj5,
    str3,
  );
  items6[1] = closure_15(ref, obj4);
  obj10.children = items6;
  return closure_17(closure_16, obj10);
}
function WaterwheelsDiscoverErrorFallback(onRetry) {
  const waterwheelsDiscoverVisibility = useWaterwheelsDiscoverAnalytics.useWaterwheelsDiscoverVisibility();
  ({ visible, initialized } = waterwheelsDiscoverVisibility);
  return colors(WaterwheelsDiscoverStatusDefault, {
    status: "error",
    visible,
    visibilityInitialized,
    onRetry: onRetry.onRetry,
  });
}
get_ActivityIndicator = fn(17);
({ RefreshControl: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const Constants = fn(1071);
({ JoinGuildSources: map1, UserSettingsSections: closure_14 } = Constants);
const jsxProd = fn(21);
({ jsx: closure_15, Fragment: closure_16, jsxs: closure_17 } = jsxProd);
const WaterwheelsDiscoverPanel = "WaterwheelsDiscoverPanel";
let closure_19 = [];
let c20 = 0;
const createStyles = fn(5242);
let obj2 = {
  content: { flex: 1 },
  feed: { flex: 1 },
  refreshSpinner: { color: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT },
};
let closure_21 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverPanel.tsx");

export default function WaterwheelsDiscoverPanel(style) {
  let waterwheelsDiscoverEnabled;
  let tmp = closure_21();
  waterwheelsDiscoverEnabled = waterwheelsDiscoverEnabled(8991).useWaterwheelsDiscoverEnabled(WaterwheelsDiscoverPanel);
  let obj = waterwheelsDiscoverEnabled(8991);
  items = [AuthenticationStore, UserStore, ApexExperimentStore];
  const stateFromStoresObject = waterwheelsDiscoverEnabled(504).useStateFromStoresObject(items, () => {
    currentUser = currentUser.getCurrentUser();
    const obj = { userId: id.getId(), gateReady: null };
    let hasLoadedResult = null != currentUser;
    if (hasLoadedResult) {
      hasLoadedResult = ApexExperimentStore.hasLoaded(currentUser.id);
    }
    obj.gateReady = hasLoadedResult;
    return obj;
  });
  const gateReady = stateFromStoresObject.gateReady;
  const items1 = [waterwheelsDiscoverEnabled, gateReady];
  const effect = noop.useEffect(() => {
    let tmp = gateReady;
    if (gateReady) {
      tmp = !waterwheelsDiscoverEnabled;
    }
    if (tmp) {
      const result = WaterwheelsDiscoverNavigation.leaveWaterwheelsDiscover();
    }
  }, items1);
  const obj3 = { style: style.style, children: null };
  let tmp7Result = null;
  const obj2 = waterwheelsDiscoverEnabled(504);
  if (waterwheelsDiscoverEnabled) {
    const obj4 = { style: tmp.content, children: null };
    const obj5 = {
      onReset: tmp2(18544).retryWaterwheelsDiscover,
      onError(arg0) {
        return gateReady(dependencyMap[34]).captureException(arg0, { tags: { feature: "waterwheels_discover" } });
      },
      fallbackRender(onRetry) {
        return closure_1_15(WaterwheelsDiscoverErrorFallback, { onRetry: onRetry.resetErrorBoundary });
      },
      children: null,
    };
    const obj6 = { enabled: waterwheelsDiscoverEnabled };
    obj5.children = closure_15(WaterwheelsDiscoverFeed, obj6);
    obj4.children = closure_15(tmp2(12135).ErrorBoundary, obj5, stateFromStoresObject.userId);
    tmp7Result = closure_15(closure_7, obj4);
  }
  obj3.children = tmp7Result;
  return closure_15(gateReady(18307), obj3);
}
