// discord_app/modules/waterwheels/discover/native/WaterwheelsDiscoverPanel.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import openUserSettings from "../../../user_settings/core/native/openUserSettings.tsx";
import WaterwheelsCardTypes from "../../cards/WaterwheelsCardTypes.tsx";
import WaterwheelsDiscoverCardDefault from "WaterwheelsDiscoverCard.tsx";
import WaterwheelsDiscoverNavigation from "WaterwheelsDiscoverNavigation.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ApexExperimentStore from "../../../experiments/apex/ApexExperimentStore.tsx";
import AuthenticationStore from "../../../../stores/AuthenticationStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";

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
function RowSeparator() {
  return closure_1_11(View, { style: closure_15().separator });
}
function WaterwheelsDiscoverFeed(enabled) {
  enabled = enabled.enabled;
  _require = undefined;
  let trackAction;
  let callback1;
  const tmp = closure_15();
  const youBarTotalHeight = require("useYouBarTotalHeight").useYouBarTotalHeight();
  _require = youBarTotalHeight;
  const tmp5 = trackAction(
    callback1.useState(() => new Set()),
    2,
  );
  const extraData = tmp5[0];
  dependencyMap = tmp5[1];
  const callback = callback1.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    dependencyMap((items) => {
      set = new Set(items);
      if (closure_1) {
        set.add(closure_0);
      } else {
        set.delete(closure_0);
      }
      return set;
    });
  }, []);
  let obj = require("useYouBarTotalHeight");
  const waterwheelsActions = require("useWaterwheelsActions").useWaterwheelsActions(callback);
  let obj2 = require("useWaterwheelsActions");
  ({ snapshot, entries, status, retry } = extraData(18249)(enabled));
  const tmp11 = extraData(18256)(snapshot.loadId, entries);
  trackAction = tmp11.trackAction;
  ({ visible, viewabilityConfigCallbackPairs } = tmp11);
  let tmp10 = extraData(18249)(enabled);
  const waterwheelsDiscoverInitialRequest = require("useWaterwheelsDiscoverFeed").useWaterwheelsDiscoverInitialRequest(
    enabled,
    visible,
    snapshot,
  );
  _require = waterwheelsActions((arg0, arg1, arg2) => {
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
          return { value: "JSON", done: null };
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
              closure_131_0 = closure_1;
              closure_131_1 = undefined;
              c6 = 1;
              closure_131_1 = tmp4(closure_0, closure_1, dependencyMap);
              c6 = 0;
            }
          } else if (1 === tmp9) {
            c6 = 0;
          } else if (2 === tmp9) {
            c6 = 0;
            if (closure_131_1 != null) {
              closure_131_1.dispose();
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
                  if (closure_131_1 != null) {
                    closure_131_1.dispose();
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
                if (closure_131_1 != null) {
                  closure_131_1.dispose();
                }
                c8 = 3;
                const obj9 = { value, done: true };
                return obj9;
              }
              c6 = 2;
            }
            c6 = 0;
            if (closure_131_1 != null) {
              closure_131_1.dispose();
            }
            c8 = 3;
            return { value: "JSON", done: null };
          }
          c6 = 3;
          if (closure_131_0.type === closure_0(8895).WaterwheelsActionType.OPEN_GAME) {
            let onJoinSettled;
            if (closure_131_1 != null) {
              onJoinSettled = closure_131_1.onJoinSettled;
            }
            c7 = 4;
            c8 = 1;
            const obj10 = {
              value: closure_0(18246).openWaterwheelsGame(closure_131_0.value.game_id, onJoinSettled, {
                hideClaim: true,
                hideLinks: true,
              }),
              done: false,
            };
            return obj10;
          } else {
            let onJoinSettled1;
            if (closure_131_1 != null) {
              onJoinSettled1 = closure_131_1.onJoinSettled;
            }
            c7 = 5;
            c8 = 1;
            const obj11 = { value: tmp6(closure_131_0, onJoinSettled1), done: false };
            return obj11;
          }
        } catch (tmp36) {
          closure_5 = tmp36;
          if (tmp5 === c6) {
            c8 = tmp3;
            throw tmp36;
          } else if (tmp2 === tmp38) {
            c7 = tmp2;
          } else if (tmp === tmp38) {
            c7 = tmp;
          } else {
            c7 = tmp3;
          }
        }
      }
    })();
  });
  items = [waterwheelsActions, trackAction];
  callback1 = callback1.useCallback(function () {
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
  const callback2 = callback1.useCallback((dependencyMap, guildId) => {
    closure_0 = dependencyMap;
    try {
      let obj = { type: "guild_profile", guildId: guildId.guildId };
      trackAction(dependencyMap, obj, "identity");
      sum = sum + 1;
      const text = `WaterwheelsDiscoverProfile:${tmp4}`;
      first = text;
      const obj3 = { key: text, content: null };
      const obj5 = { guildId: null, guildName: null, footerAction: null };
      ({ guildId: obj4.guildId, name: obj4.guildName } = guildId);
      const obj2 = closure_0(5581);
      const obj8 = {
        server: guildId,
        variant: "primary",
        fullWidth: true,
        onAction: function handleSheetAction(type, arg1) {
          if (type.type === WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GUILD) {
            ActionSheetActionCreatorsDefault.hideActionSheet(text);
          }
          callback1(closure_0, type, arg1);
        },
      };
      obj5.footerAction = closure_1_11(closure_0(18264).ServerActionButton, obj8);
      obj3.content = closure_1_11(first(18259), obj5);
      obj2.showActionSheet(obj3);
      const tmp10 = first(18259);
    } catch (err) {}
  }, items1);
  const items2 = [trackAction];
  const callback3 = callback1.useCallback((dependencyMap, provider) => {
    try {
      const obj = { type: "connection_settings", provider };
      trackAction(dependencyMap, obj, "button");
      const obj3 = { screen: UserSettingsSections.CONNECTIONS };
      openUserSettings.openUserSettings(obj3);
    } catch (err) {}
  }, items2);
  const items3 = [callback1, callback3, callback2, extraData];
  const items4 = [youBarTotalHeight];
  const callback4 = callback1.useCallback(
    (entry) =>
      closure_2_11(WaterwheelsDiscoverCardDefault, {
        entry: entry.item,
        joiningGuildIds,
        onAction: callback1,
        onProfileOpen: callback2,
        onConnectionOpen: callback3,
      }),
    items3,
  );
  const memo = callback1.useMemo(() => {
    const obj = { contentContainer: { paddingBottom }, scrollIndicator: { bottom: paddingBottom } };
    return obj;
  }, items4);
  if ("cards" !== status) {
    let obj4 = { style: null, children: null };
    const items5 = [tmp.feed, memo.contentContainer];
    obj4.style = items5;
    let obj5 = { status, onRetry: retry, retryAfterAt: snapshot.retryAfterAt };
    obj4.children = closure_11(tmp9(18274), obj5);
    let obj6 = obj4;
  } else {
    obj6 = { style: tmp.feed, children: null };
    let obj7 = {
      data: entries,
      extraData,
      renderItem: callback4,
      keyExtractor,
      getItemType,
      ItemSeparatorComponent: RowSeparator,
      ListHeaderComponent: null,
      contentContainerStyle: null,
      scrollIndicatorInsets: null,
      viewabilityConfigCallbackPairs: null,
      accessibilityLabel: null,
    };
    let tmp18Result;
    if ("error" === snapshot.status) {
      const obj13 = { onRetry: retry, retryAfterAt: snapshot.retryAfterAt };
      tmp18Result = closure_11(tmp2(18274).WaterwheelsDiscoverRefreshError, obj13);
    }
    obj7.ListHeaderComponent = tmp18Result;
    ({ contentContainer: obj8.contentContainerStyle, scrollIndicator: obj8.scrollIndicatorInsets } = memo);
    obj7.viewabilityConfigCallbackPairs = viewabilityConfigCallbackPairs;
    const intl = tmp2(1112).intl;
    obj7.accessibilityLabel = intl.string(tmp9(2711)["EZRv/H"]);
    let loadId = snapshot.loadId;
    if (loadId == null) {
      loadId = WaterwheelsDiscoverPanel;
    }
    obj6.children = closure_11(tmp2(7529).FlashList, obj7, loadId);
  }
  return closure_11(callback2, obj6);
}
const View = fn(17).View;
const UserSettingsSections = fn(1071).UserSettingsSections;
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12 } = jsxProd);
const WaterwheelsDiscoverPanel = "WaterwheelsDiscoverPanel";
let c14 = 0;
const createStyles = fn(5154);
let obj2 = {
  content: { flex: 1 },
  feed: { flex: 1 },
  separator: { height: 1, backgroundColor: nativeDefault.colors.BORDER_SUBTLE },
};
let closure_15 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverPanel.tsx");

export default function WaterwheelsDiscoverPanel(style) {
  let waterwheelsDiscoverEnabled;
  let tmp = closure_15();
  waterwheelsDiscoverEnabled = waterwheelsDiscoverEnabled(8884).useWaterwheelsDiscoverEnabled(WaterwheelsDiscoverPanel);
  let obj = waterwheelsDiscoverEnabled(8884);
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
  let tmp9 = null;
  const obj2 = waterwheelsDiscoverEnabled(504);
  const tmp7 = gateReady;
  if (waterwheelsDiscoverEnabled) {
    const obj4 = { style: tmp.content, children: null };
    const items2 = [closure_11(tmp7(18278), {})];
    const obj5 = { enabled: waterwheelsDiscoverEnabled };
    items2[1] = closure_11(WaterwheelsDiscoverFeed, obj5, stateFromStoresObject.userId);
    obj4.children = items2;
    tmp9 = closure_12(View, obj4);
  }
  obj3.children = tmp9;
  return closure_11(gateReady(18015), obj3);
}
