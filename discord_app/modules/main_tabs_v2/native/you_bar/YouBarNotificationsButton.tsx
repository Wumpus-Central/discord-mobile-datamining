// discord_app/modules/main_tabs_v2/native/you_bar/YouBarNotificationsButton.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import RootNavigationRef from "../../RootNavigationRef.native.tsx";
import AnalyticsLocationDefault from "../../../app_analytics/AnalyticsLocation.tsx";
import trackNavButtonClickedDefault from "../utils/trackNavButtonClicked.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import SavedMessagesStore from "../../../saved_messages/SavedMessagesStore.tsx";

const require = globalThis.__r;

require = fn;
const View = fn(17).View;
const YouBarConstants = fn(17682);
({
  YOU_BAR_SPRING_CONFIG: closure_6,
  YOU_BAR_BUTTON_HIT_SLOP: metroImportDefault,
  YOU_BAR_BUTTON_ICON_SIZE,
} = YouBarConstants);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5398);
let obj = {
  icon: { width: YOU_BAR_BUTTON_ICON_SIZE, height: YOU_BAR_BUTTON_ICON_SIZE },
  iconContainer: { display: "flex", flexDirection: "row", alignItems: "center" },
  overdueReminderDot: { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_NOTIFICATION },
};
let closure_10 = createStyles.createStyles(obj);
let closure_11 = {
  code: "(function YouBarNotificationsButtonTsx1(){let[withSpring,badgeCount,YOU_BAR_SPRING_CONFIG,workletTokensSpacePx4]=this.__closure;return{transform:[{scaleX:withSpring(badgeCount>0?1:0,YOU_BAR_SPRING_CONFIG)}],marginLeft:withSpring(badgeCount>0?workletTokensSpacePx4:0,YOU_BAR_SPRING_CONFIG),opacity:withSpring(badgeCount>0?1:0,YOU_BAR_SPRING_CONFIG)};})",
};
let obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_NOTIFICATION };
const size = fn(2);
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/you_bar/YouBarNotificationsButton.tsx");

export default noop.memo(function YouBarNotificationsButton(hasNameplate) {
  hasNameplate = hasNameplate.hasNameplate;
  importDefault = undefined;
  let callback;
  const tmp = closure_10();
  value = require("useNotificationsTabBadge")().value;
  _require = value;
  items = [closure_11, require("spring/spring").withSpring, value, closure_6, require("native").space.PX_4];
  _require = undefined;
  importDefault = undefined;
  callback = undefined;
  let callback1;
  [tmp5, tmp6, tmp7, tmp8, tmp9] = items;
  class YouBarNotificationsButtonTsx1 {
    constructor() {
      tmp = closure_0;
      tmp2 = closure_1;
      num = 0;
      if (closure_1 > 0) {
        num = 1;
      }
      obj = { transform: null, marginLeft: null, opacity: null };
      obj1 = { scaleX: tmp(num, closure_2) };
      tmp3 = closure_2;
      items = [];
      items[0] = obj1;
      obj.transform = items;
      num2 = 0;
      if (tmp2 > 0) {
        num2 = closure_3;
      }
      obj.marginLeft = tmp(num2, tmp3);
      num3 = 0;
      if (tmp2 > 0) {
        num3 = 1;
      }
      obj.opacity = tmp(num3, tmp3);
      return obj;
    }
  }
  const items1 = [tmp6, tmp7, tmp8, tmp9];
  YouBarNotificationsButtonTsx1.__closure = items1;
  YouBarNotificationsButtonTsx1.__workletHash = 6482947619822;
  YouBarNotificationsButtonTsx1.__initData = tmp5;
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    YouBarNotificationsButtonTsx1,
  );
  let obj = require("../../../../../_runtime/metro/01662__.js");
  const tmp2 = importDefault;
  const items2 = [SavedMessagesStore];
  const stateFromStores = require("initialize").useStateFromStores(items2, () =>
    overdueMessageReminderCount.getOverdueMessageReminderCount(),
  );
  importDefault = tmp12;
  callback = callback1.useCallback(() => {
    const result = badgeCount(callback[11]).triggerHapticFeedback(badgeCount(callback[11]).HapticFeedbackTypes.SOFT);
    const obj = badgeCount(callback[11]);
    badgeCount(callback[12]).showForLaterModal(badgeCount(callback[13]).SavedMessageSortTypes.BOOKMARK);
  }, []);
  const items3 = [value, stateFromStores > 0 && 0 === value];
  callback1 = callback1.useCallback((gesture) => {
    const obj = {
      location: AnalyticsLocationDefault.YOU_BAR,
      button: "notifications",
      badgeCount,
      hasDotBadge,
      gesture,
    };
    return trackNavButtonClickedDefault(obj);
  }, items3);
  const items4 = [callback1];
  const items5 = [callback1, callback];
  const callback2 = callback1.useCallback(() => {
    callback1("tap");
    const rootNavigationRef = RootNavigationRef.getRootNavigationRef();
    if (null != rootNavigationRef) {
      rootNavigationRef.navigate("notifications", { inNestedNavigator: true });
    }
  }, items4);
  const callback3 = callback1.useCallback(() => {
    callback1("long_press");
    callback();
  }, items5);
  const items6 = [callback];
  const memo = callback1.useMemo(() => {
    const obj = { name: "open-bookmarks", label: null };
    const intl = badgeCount(callback[17]).intl;
    obj.label = intl.string(badgeCount(callback[17]).t["2pAkDA"]);
    items = [obj];
    return items;
  }, []);
  const callback4 = callback1.useCallback((nativeEvent) => {
    if ("open-bookmarks" === nativeEvent.nativeEvent.actionName) {
      callback();
    }
  }, items6);
  const obj2 = { size: "custom", style: tmp.icon, color: null };
  let str;
  if (hasNameplate) {
    str = "white";
  }
  obj2.color = str;
  const tmp4Result = require("initialize");
  let intl = tmp4(tmp3[17]).intl;
  const formatToPlainStringResult = intl.formatToPlainString(require("util").t.kedGua, { count: value });
  let combined = formatToPlainStringResult;
  if (stateFromStores > 0 && 0 === value) {
    const intl2 = tmp4(tmp3[17]).intl;
    const obj3 = { count: stateFromStores };
    const _HermesInternal = HermesInternal;
    combined = "" + formatToPlainStringResult + ", " + intl2.formatToPlainString(tmp4(tmp3[17]).t.yBmFPA, obj3);
  }
  const obj4 = {
    accessibilityLabel: combined,
    accessibilityActions: memo,
    onAccessibilityAction: callback4,
    variant: null,
    size: "sm",
    icon: null,
    onPress: null,
    onLongPress: null,
    hitSlop: null,
  };
  let str4 = "secondary-overlay";
  if (!hasNameplate) {
    let str5 = "tertiary";
    if (value > 0) {
      str5 = "secondary";
    }
    str4 = str5;
  }
  const obj5 = { children: null };
  obj4.variant = str4;
  const obj6 = { style: tmp.iconContainer, children: null };
  const tmp19Result = closure_8(require("BellIcon").BellIcon, obj2);
  const items7 = [
    closure_8(require("YouBarButton").YouBarButtonIcon, {
      icon: closure_8(require("BellIcon").BellIcon, obj2),
      hasBadge: stateFromStores > 0 && 0 === value,
      badgeStyle: tmp.overdueReminderDot,
    }),
  ];
  const obj7 = {
    icon: closure_8(require("BellIcon").BellIcon, obj2),
    hasBadge: stateFromStores > 0 && 0 === value,
    badgeStyle: tmp.overdueReminderDot,
  };
  items7[1] = closure_8(tmp2(callback[8]).View, {
    style: animatedStyle,
    children: closure_8(require("native").Badge, { value }),
  });
  obj6.children = items7;
  obj4.icon = closure_9(View, obj6);
  obj4.onPress = callback2;
  obj4.onLongPress = callback3;
  obj4.hitSlop = hitSlop;
  obj5.children = closure_8(require("IconButton").IconButton, obj4);
  return closure_8(require("YouBarButton").YouBarButtonContainer, obj5);
});
