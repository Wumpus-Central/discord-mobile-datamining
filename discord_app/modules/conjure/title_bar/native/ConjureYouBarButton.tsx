// discord_app/modules/conjure/title_bar/native/ConjureYouBarButton.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsLocationDefault from "../../../app_analytics/AnalyticsLocation.tsx";
import useConjureWandStatusDefault from "useConjureWandStatus.tsx";
import ConjureWorkingWandDefault from "ConjureWorkingWand.tsx";
import openConjureProjectsSheetDefault from "../../projects/native/openConjureProjectsSheet.tsx";
import confirmConjureYouBarPinDefault from "confirmConjureYouBarPin.tsx";
import trackNavButtonClickedDefault from "../../../main_tabs_v2/native/utils/trackNavButtonClicked.tsx";
import YouBarButtonDefault from "../../../main_tabs_v2/native/you_bar/YouBarButton.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = fn;
const YOU_BAR_BUTTON_ICON_SIZE = fn(17489).YOU_BAR_BUTTON_ICON_SIZE;
const jsx = fn(21).jsx;
const createStyles = fn(5327);
let obj = {
  icon: { width: YOU_BAR_BUTTON_ICON_SIZE, height: YOU_BAR_BUTTON_ICON_SIZE },
  badge: { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND },
};
let closure_6 = createStyles.createStyles(obj);
let obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/title_bar/native/ConjureYouBarButton.tsx");

export default noop.memo(function ConjureYouBarButton(hasNameplate) {
  hasNameplate = hasNameplate.hasNameplate;
  const tmp = closure_6();
  const tmp4 = useConjureWandStatusDefault();
  const hasBadge = tmp4.hasBadge;
  ({ working, accessibilityLabel } = tmp4);
  items = [hasBadge];
  const isFocused = hasBadge(1509).useIsFocused();
  const items1 = [hasBadge];
  const callback = noop.useCallback(() => {
    const obj = { location: AnalyticsLocationDefault.YOU_BAR, button: "conjure", hasDotBadge: hasBadge };
    trackNavButtonClickedDefault(obj);
    openConjureProjectsSheetDefault();
  }, items);
  const callback1 = noop.useCallback(() => {
    const obj = {
      location: AnalyticsLocationDefault.YOU_BAR,
      button: "conjure",
      hasDotBadge: hasBadge,
      gesture: "long_press",
    };
    trackNavButtonClickedDefault(obj);
    confirmConjureYouBarPinDefault(false);
  }, items1);
  const obj2 = {
    hasNameplate,
    icon: null,
    hasBadge: null,
    badgeStyle: null,
    onPress: null,
    onLongPress: null,
    accessibilityLabel: null,
  };
  let obj = hasBadge(1509);
  const tmp5 = hasBadge;
  if (working) {
    const obj3 = { size: YOU_BAR_BUTTON_ICON_SIZE, paused: !isFocused };
    let tmp9Result = jsx(ConjureWorkingWandDefault, { size: YOU_BAR_BUTTON_ICON_SIZE, paused: !isFocused });
  } else {
    const obj4 = { size: "custom", style: tmp.icon, color: null };
    let str;
    if (hasNameplate) {
      str = "white";
    }
    obj4.color = str;
    tmp9Result = jsx(tmp5(11002).MagicWandIcon, { size: "custom", style: tmp.icon, color: null });
  }
  obj2.icon = tmp9Result;
  obj2.hasBadge = hasBadge;
  obj2.badgeStyle = tmp.badge;
  obj2.onPress = callback;
  let tmp13;
  if (hasNameplate.canUnpin) {
    tmp13 = callback1;
  }
  obj2.onLongPress = tmp13;
  obj2.accessibilityLabel = accessibilityLabel;
  return jsx(YouBarButtonDefault, {
    hasNameplate,
    icon: null,
    hasBadge: null,
    badgeStyle: null,
    onPress: null,
    onLongPress: null,
    accessibilityLabel: null,
  });
});
