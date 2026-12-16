// discord_app/modules/waterwheels/discover/native/WaterwheelsDiscoverPanel.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import openUserSettings from "../../../user_settings/core/native/openUserSettings.tsx";
import WaterwheelsDiscoverContentTypesExperiment from "../WaterwheelsDiscoverContentTypesExperiment.tsx";
import useWaterwheelsDiscoverAnalytics from "useWaterwheelsDiscoverAnalytics.tsx";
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
  let str = "announcement";
  if (!("announcement" in card)) {
    if ("post" !== card.card.layout.type) {
      let str3 = card.card.layout.type;
    } else {
      str3 = "connection_post";
    }
    str = str3;
  }
  return str;
}
function WaterwheelsDiscoverFeed(enabled) {
  enabled = enabled.enabled;
  let waterwheelsActions;
  asyncGeneratorStep = undefined;
  noop = undefined;
  entries = undefined;
  announcementSlot = undefined;
  let loadId2;
  let announcement;
  let visible;
  trackAction = undefined;
  let trackScroll;
  closure_14 = undefined;
  let str2;
  let combined;
  closure_17 = undefined;
  let callback1;
  let ref;
  let callback2;
  let callback3;
  let callback4;
  let callback5;
  const tmp = callback4();
  _require = tmp;
  const youBarTotalHeight = require("useYouBarTotalHeight").useYouBarTotalHeight();
  let obj = require("useYouBarTotalHeight");
  waterwheelsActions = require("useWaterwheelsActions").useWaterwheelsActions();
  let obj2 = require("useWaterwheelsActions");
  [tmp7, c3] = noop.useState(false);
  _slicedToArray = noop.useRef(false);
  noop = noop.useRef(null);
  const effect = noop.useEffect(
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
  const callback = noop.useCallback(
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
                  v0(true);
                  if (obj3.hasDiscoverRequestInFlight()) {
                    ref.current = tmp30(tmp40[19]).subscribeDiscoverRequests(
                      v0(async () => {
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
                                  let result = tmp34(tmp7[19]).hasDiscoverJoinSinceLoad();
                                  if (result) {
                                    result = "error" !== discoverSnapshot.getDiscoverSnapshot().status;
                                  }
                                  const tmp34Result = tmp34(tmp7[19]);
                                }
                                obj7 = v2(tmp22[19]);
                                v2 = 2;
                                c4 = 1;
                                const obj4 = {
                                  value: v2(tmp7[19]).fetchDehydrated({ isDiscoverPullRefresh: true }),
                                  done: false,
                                };
                                return obj4;
                              }
                            } else if (1 === tmp7) {
                              c3 = 0;
                              closure_128_4.current = false;
                              closure_128_3(false);
                              throw tmp22;
                            } else if (arg0 === 1) {
                              c4 = 3;
                              throw value;
                            } else if (arg0 === 2) {
                              c3 = 0;
                              closure_128_4.current = false;
                              closure_128_3(false);
                              c4 = 3;
                              const obj = { value, done: true };
                              return obj;
                            }
                            c3 = 0;
                            closure_128_4.current = false;
                            closure_128_3(false);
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
                    const tmp30Result = tmp30(tmp40[19]);
                  } else {
                    v0 = 1;
                    discoverSnapshot = discoverSnapshot.getDiscoverSnapshot();
                    if ("success" === discoverSnapshot.status) {
                      if (tmp30Result3.shouldSkipDiscoverPullRefresh()) {
                        const promise = new Promise((arg0) => setTimeout(arg0, 400));
                        v2 = 3;
                        c4 = 1;
                        const obj5 = { value: promise, done: false };
                        return obj5;
                      }
                      tmp30Result3 = tmp30(tmp40[19]);
                    }
                    const obj6 = { isDiscoverPullRefresh: true, forceRefresh: "error" === discoverSnapshot.status };
                    v2 = 2;
                    c4 = 1;
                    let obj7 = { value: tmp30(tmp40[19]).fetchDehydrated(obj6), done: false };
                    return obj7;
                  }
                  obj3 = v2(tmp40[19]);
                }
              }
              c4 = 3;
            }
          } else if (1 === tmp7) {
            v0 = 0;
            closure_128_4.current = false;
            closure_128_3(false);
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
              v0 = 0;
              closure_128_4.current = false;
              closure_128_3(false);
              c4 = 3;
              let obj = { value, done: true };
              return obj;
            }
            v0 = 0;
            closure_128_4.current = false;
            closure_128_3(false);
          }
          v0 = 0;
          closure_128_4.current = false;
          closure_128_3(false);
          c4 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } catch (tmp40) {
          if (tmp4 === v0) {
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
  const tmp12 = youBarTotalHeight(waterwheelsActions[20])(enabled);
  ({ snapshot, entries } = tmp12);
  ({ status, retry, announcementSlot } = tmp12);
  const tmp6 = _slicedToArray(noop.useState(false), 2);
  const tmp9 = asyncGeneratorStep;
  closure_8 = _slicedToArray(noop.useState(Date.now), 2)[1];
  let tmp16 = null;
  if ("cards" === status) {
    let loadId1;
    if (announcementSlot != null) {
      loadId1 = announcementSlot.loadId;
    }
    tmp16 = null;
    if (loadId1 === snapshot.loadId) {
      tmp16 = null;
      if (tmp14 < announcementSlot.expiresAt) {
        tmp16 = announcementSlot;
      }
    }
  }
  loadId2 = undefined;
  if (tmp16 != null) {
    loadId2 = tmp16.loadId;
  }
  announcement = undefined;
  if (tmp16 != null) {
    announcement = tmp16.announcement;
  }
  items = [announcement, entries, loadId2];
  const memo = obj3.useMemo(() => {
    if (null != announcement) {
      if (null != loadId2) {
        const obj = { key: null, loadId: null, announcement: null };
        const _HermesInternal = HermesInternal;
        obj.key = "" + loadId2 + ":" + announcement.itemId;
        obj.loadId = loadId2;
        obj.announcement = announcement;
        items = [obj];
        HermesBuiltin.arraySpread(entries, 1);
      }
      return items;
    }
    items = entries;
  }, items);
  let tmp22 = null;
  const tmp13 = _slicedToArray(noop.useState(Date.now), 2);
  if (snapshot.hasSnapshot) {
    let str = snapshot.loadId;
    if (str == null) {
      str = "none";
    }
    tmp22 = str;
  }
  const tmp11ResultResult = youBarTotalHeight(waterwheelsActions[21])(tmp22, memo);
  visible = tmp11ResultResult.visible;
  ({ visibilityInitialized, trackAction } = tmp11ResultResult);
  trackScroll = tmp11ResultResult.trackScroll;
  closure_14 = obj3.useRef(0);
  str2 = "status";
  if ("cards" === status) {
    let loadId = snapshot.loadId;
    if (loadId == null) {
      loadId = callback1;
    }
    let _HermesInternal = HermesInternal;
    str2 = "cards:" + loadId;
  }
  let tmp24 = tmp15;
  if ("cards" === status) {
    tmp24 = "error" === snapshot.status;
  }
  const tmp11Result = youBarTotalHeight(waterwheelsActions[21]);
  combined = "" + str2 + ":" + tmp24 + ":" + tmp11(tmp3[22])().width + ":" + require("useFontScale").useFontScale();
  closure_17 = obj3.useRef({ listKey: str2, headerKey: combined, slotY: null, scrollY: 0 });
  const items1 = [combined, str2];
  const layoutEffect = obj3.useLayoutEffect(() => {
    const current = closure_17.current;
    const obj = { listKey: str2, headerKey: combined, slotY: null, scrollY: null };
    let num = 0;
    if (current.listKey === str2) {
      num = current.scrollY;
    }
    obj.scrollY = num;
    closure_17.current = obj;
  }, items1);
  const items2 = [announcementSlot, visible];
  const effect1 = obj3.useEffect(() => {
    if (null != announcementSlot) {
      const _Date = Date;
      closure_8(Date.now());
      const _setTimeout = setTimeout;
      const _Math = Math;
      const _Date2 = Date;
      const timeout = setTimeout(() => closure_1_8(Date.now()), Math.max(0, tmp.expiresAt - Date.now()));
      return () => clearTimeout(closure_0);
    }
  }, items2);
  const items3 = [combined, loadId2, visible, youBarTotalHeight];
  callback1 = obj3.useCallback(() => {
    const current = closure_17.current;
    const slotY = current.slotY;
    if (visible) {
      if (null != loadId2) {
        if (current.headerKey === combined) {
          if (null != slotY) {
            const diff = slotY - tmp;
            try {
              let result = diff >= 0;
              if (result) {
                result = tmp7 >= PX_40;
              }
              if (result) {
                result = ICYMIStore.claimDiscoverAnnouncementExposure(tmp2);
              }
              if (result) {
                const result1 =
                  WaterwheelsDiscoverContentTypesExperiment.trackDiscoverAnnouncementExposure(WaterwheelsDiscoverPanel);
              }
            } catch (err) {}
          }
        }
      }
    }
  }, items3);
  const items4 = [callback1];
  const effect2 = obj3.useEffect(callback1, items4);
  ref = obj3.useRef(false);
  const tmp2Result = require("useFontScale");
  const waterwheelsDiscoverInitialRequest = require("useWaterwheelsDiscoverFeed").useWaterwheelsDiscoverInitialRequest(
    enabled,
    visible,
    snapshot,
  );
  _require = tmp9(function* (arg0, arg1, arg2) {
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
            closure_131_2 = trackAction(closure_0, closure_1, waterwheelsActions);
            c6 = 0;
          }
        } else if (1 === tmp9) {
          c6 = 0;
        } else if (2 === tmp9) {
          c6 = 0;
          if (closure_131_2 != null) {
            closure_131_2.dispose();
          }
          throw closure_5;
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
        if (closure_131_1.type === closure_0(waterwheelsActions[16]).WaterwheelsActionType.OPEN_GAME) {
          c7 = 4;
          c8 = 1;
          const obj10 = {
            value: closure_0(waterwheelsActions[18]).openWaterwheelsGame(closure_131_1.value.game_id, {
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
          const obj11 = { source: trackScroll.WATERWHEELS_DISCOVER, loadId: closure_131_0.loadId };
          c7 = 5;
          c8 = 1;
          const obj12 = { value: waterwheelsActions(closure_131_1, onJoinSettled, obj11), done: false };
          return obj12;
        }
      } catch (tmp35) {
        closure_5 = tmp35;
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
  });
  const items5 = [waterwheelsActions, trackAction];
  callback2 = obj3.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items5);
  const items6 = [callback2, trackAction];
  callback3 = obj3.useCallback((dependencyMap, guildId) => {
    try {
      let obj = { type: "guild_profile", guildId: guildId.guildId };
      trackAction(dependencyMap, obj, "identity");
      (function openDiscoverProfile(guildId, arg1) {
        dependencyMap = arg1;
        const sum = closure_21 + 1;
        closure_21 = sum;
        const text = `WaterwheelsDiscoverProfile:${tmp}`;
        closure_1 = text;
        const obj2 = { key: text, content: null };
        const obj3 = { guildId: guildId.guildId, guildName: guildId.name, footerAction: null };
        let obj = dependencyMap(5740);
        obj3.footerAction = closure_15(dependencyMap(18696).ServerActionButton, {
          server: guildId,
          fullWidth: true,
          onAction: function handleSheetAction(type, arg1) {
            if (type.type === closure_0(9078).WaterwheelsActionType.OPEN_GUILD) {
              youBarTotalHeight(5740).hideActionSheet(text);
              const obj = youBarTotalHeight(5740);
            }
            closure_0(type, arg1);
          },
        });
        obj2.content = closure_15(closure_1(18691), obj3);
        obj.showActionSheet(obj2);
      })(guildId, (arg0, arg1) => callback2(closure_0, arg0, arg1));
    } catch (err) {}
  }, items6);
  const items7 = [trackAction];
  callback4 = obj3.useCallback((dependencyMap, provider) => {
    try {
      const obj = { type: "connection_settings", provider };
      trackAction(dependencyMap, obj, "button");
      const obj3 = { screen: constants.CONNECTIONS };
      openUserSettings.openUserSettings(obj3);
    } catch (err) {}
  }, items7);
  const items8 = [trackAction];
  callback5 = obj3.useCallback((dependencyMap, gameId) => {
    try {
      const obj = { type: "add_game", gameId };
      trackAction(dependencyMap, obj, "button");
    } catch (err) {}
  }, items8);
  const items9 = [callback2, callback4, callback5, callback3, tmp.announcementAction, trackAction];
  const items10 = [youBarTotalHeight];
  const callback6 = obj3.useCallback((item) => {
    item = item.item;
    announcement = undefined;
    let obj3;
    if ("announcement" in item) {
      announcement = item.announcement;
      obj3 = { guildId: null, name: null };
      ({ guildId: obj2.guildId, title: obj2.name } = announcement);
      const obj4 = {
        announcement,
        onProfileOpen() {
          return callback3(item, obj3);
        },
        onExpand() {
          try {
            const obj = { type: "expand_announcement", guildId: announcement.guildId };
            trackAction(item, obj, "button");
          } catch (err) {}
        },
        action: null,
      };
      const obj5 = { style: item.announcementAction, children: null };
      const obj9 = {
        server: obj3,
        onAction(arg0, arg1) {
          return callback2(item, arg0, arg1);
        },
      };
      obj5.children = str2(closure_0(waterwheelsActions[15]).ServerActionButton, obj9);
      obj4.action = str2(announcementSlot, obj5);
      return str2(youBarTotalHeight(waterwheelsActions[26]), obj4, item.key);
    } else {
      let obj = {
        entry: item,
        onAction: callback2,
        onGameAdded: callback5,
        onProfileOpen: callback3,
        onConnectionOpen: callback4,
      };
      return str2(youBarTotalHeight(waterwheelsActions[15]), obj);
    }
  }, items9);
  const memo1 = obj3.useMemo(() => {
    const obj = {
      contentContainer: { flexGrow: 1, paddingBottom: youBarTotalHeight },
      scrollIndicator: { bottom: youBarTotalHeight },
    };
    return obj;
  }, items10);
  const items11 = [str2(youBarTotalHeight(waterwheelsActions[27]), { status })];
  let obj4 = {
    style: tmp.feed,
    onLayout(nativeEvent) {
      closure_14.current = nativeEvent.nativeEvent.layout.height;
      callback1();
    },
    children: null,
  };
  let tmp41 = memo;
  if ("cards" !== status) {
    tmp41 = ref;
  }
  let obj5 = {
    data: tmp41,
    refreshControl: str2(entries, { refreshing: tmp7, onRefresh: callback, tintColor: tmp.refreshSpinner.color }),
    renderItem: callback6,
    keyExtractor: callback5,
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
  let obj8 = {
    onLayout(nativeEvent) {
      if (closure_17.current.headerKey === combined) {
        const layout = nativeEvent.nativeEvent.layout;
        tmp.current.slotY = layout.y + layout.height;
        callback1();
      }
    },
    children: null,
  };
  const items12 = [str2(youBarTotalHeight(waterwheelsActions[29]), {})];
  let tmp39Result = null;
  if (tmp24) {
    let obj9 = { visible, visibilityInitialized, onRetry: retry, retryAfterAt: snapshot.retryAfterAt };
    tmp39Result = tmp39(tmp2(tmp3[30]).WaterwheelsDiscoverRefreshError, obj9);
  }
  items12[1] = tmp39Result;
  obj8.children = items12;
  obj5.ListHeaderComponent = combined(announcementSlot, obj8, combined);
  let tmp39Result2 = null;
  if ("cards" !== status) {
    let obj10 = { status, visible, visibilityInitialized, onRetry: retry, retryAfterAt: snapshot.retryAfterAt };
    tmp39Result2 = tmp39(tmp11(tmp3[30]), obj10);
  }
  let obj11 = { children: null };
  obj5.ListEmptyComponent = tmp39Result2;
  ({ contentContainer: obj7.contentContainerStyle, scrollIndicator: obj7.scrollIndicatorInsets } = memo1);
  obj5.onScrollBeginDrag = function onScrollBeginDrag() {
    closure_19.current = true;
    trackScroll();
  };
  obj5.onScrollEndDrag = function onScrollEndDrag() {
    closure_19.current = false;
  };
  obj5.onScroll = function onScroll(nativeEvent) {
    if (closure_17.current.listKey === str2) {
      tmp.current.scrollY = nativeEvent.nativeEvent.contentOffset.y;
      callback1();
    }
    if (ref.current) {
      trackScroll();
    }
  };
  obj5.viewabilityConfigCallbackPairs = tmp11ResultResult.viewabilityConfigCallbackPairs;
  const intl = tmp2(tmp3[31]).intl;
  obj5.accessibilityLabel = intl.string(youBarTotalHeight(waterwheelsActions[32])["EZRv/H"]);
  obj4.children = str2(require("../../../../../discord_common/js/packages/flash-list/index.js").FlashList, obj5, str2);
  items11[1] = str2(announcementSlot, obj4);
  obj11.children = items11;
  return combined(closure_17, obj11);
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
({ jsx: closure_15, jsxs: closure_16, Fragment: closure_17 } = jsxProd);
const WaterwheelsDiscoverPanel = "WaterwheelsDiscoverPanel";
let closure_19 = [];
const PX_40 = nativeDefault.space.PX_40;
let c21 = 0;
const createStyles = fn(5310);
let obj2 = {
  content: { flex: 1 },
  feed: { flex: 1 },
  announcementAction: {
    minWidth: nativeDefault.space.PX_64,
    minHeight: nativeDefault.space.PX_40,
    justifyContent: "center",
  },
  refreshSpinner: null,
};
let obj3 = { minWidth: nativeDefault.space.PX_64, minHeight: nativeDefault.space.PX_40, justifyContent: "center" };
obj2.refreshSpinner = { color: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT };
let closure_22 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverPanel.tsx");

export default function WaterwheelsDiscoverPanel(style) {
  let waterwheelsDiscoverEnabled;
  let tmp = closure_22();
  waterwheelsDiscoverEnabled = waterwheelsDiscoverEnabled(9072).useWaterwheelsDiscoverEnabled(WaterwheelsDiscoverPanel);
  let obj = waterwheelsDiscoverEnabled(9072);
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
      onReset: tmp2(18715).retryWaterwheelsDiscover,
      onError(arg0) {
        return gateReady(dependencyMap[38]).captureException(arg0, { tags: { feature: "waterwheels_discover" } });
      },
      fallbackRender(onRetry) {
        return closure_1_15(WaterwheelsDiscoverErrorFallback, { onRetry: onRetry.resetErrorBoundary });
      },
      children: null,
    };
    const obj6 = { enabled: waterwheelsDiscoverEnabled };
    obj5.children = closure_15(WaterwheelsDiscoverFeed, obj6);
    obj4.children = closure_15(tmp2(12284).ErrorBoundary, obj5, stateFromStoresObject.userId);
    tmp7Result = closure_15(closure_7, obj4);
  }
  obj3.children = tmp7Result;
  return closure_15(gateReady(18457), obj3);
}
