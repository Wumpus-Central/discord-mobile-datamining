// === Module 19200: ConjureYouBarButton ===

// Module 19200 (ConjureYouBarButton)
import nativeDefault from "native" /* 575 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7861 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 15031 */;
import ConjureWorkingWandDefault from "ConjureWorkingWand" /* 15040 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 15042 */;
import confirmConjureYouBarPinDefault from "confirmConjureYouBarPin" /* 15047 */;
import trackNavButtonClickedDefault from "trackNavButtonClicked" /* 19112 */;
import YouBarButtonDefault from "YouBarButton" /* 19201 */;
import noop from "module_19" /* 19 */;

const require = fn;
const YOU_BAR_BUTTON_ICON_SIZE = fn(17682).YOU_BAR_BUTTON_ICON_SIZE;
const jsx = fn(21).jsx;
const createStyles = fn(5398);
let obj = { icon: { width: YOU_BAR_BUTTON_ICON_SIZE, height: YOU_BAR_BUTTON_ICON_SIZE }, badge: { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND } };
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
  const isFocused = hasBadge(1510).useIsFocused();
  const items1 = [hasBadge];
  const callback = noop.useCallback(() => {
    const obj = { location: AnalyticsLocationDefault.YOU_BAR, button: "conjure", hasDotBadge: hasBadge };
    trackNavButtonClickedDefault(obj);
    openConjureProjectsSheetDefault();
  }, items);
  const callback1 = noop.useCallback(() => {
    const obj = { location: AnalyticsLocationDefault.YOU_BAR, button: "conjure", hasDotBadge: hasBadge, gesture: "long_press" };
    trackNavButtonClickedDefault(obj);
    confirmConjureYouBarPinDefault(false);
  }, items1);
  const obj2 = { hasNameplate, icon: null, hasBadge: null, badgeStyle: null, onPress: null, onLongPress: null, accessibilityLabel: null };
  let obj = hasBadge(1510);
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
    tmp9Result = jsx(tmp5(11146).MagicWandIcon, { size: "custom", style: tmp.icon, color: null });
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
  return jsx(YouBarButtonDefault, { hasNameplate, icon: null, hasBadge: null, badgeStyle: null, onPress: null, onLongPress: null, accessibilityLabel: null });
});