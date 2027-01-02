// === Module 19345: ConjureYouBarButton ===

// Module 19345 (ConjureYouBarButton)
import nativeDefault from "native" /* 575 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7862 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 15210 */;
import useConjureCopyTooltipDefault from "useConjureCopyTooltip" /* 15213 */;
import ConjureWorkingWandDefault from "ConjureWorkingWand" /* 15217 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 15219 */;
import confirmConjureYouBarPinDefault from "confirmConjureYouBarPin" /* 15221 */;
import trackNavButtonClickedDefault from "trackNavButtonClicked" /* 19255 */;
import YouBarButtonDefault from "YouBarButton" /* 19346 */;
import noop from "module_19" /* 19 */;

const require = fn;
const View = fn(17).View;
const YOU_BAR_BUTTON_ICON_SIZE = fn(12349).YOU_BAR_BUTTON_ICON_SIZE;
const jsx = fn(21).jsx;
const createStyles = fn(5398);
let obj = { icon: { width: YOU_BAR_BUTTON_ICON_SIZE, height: YOU_BAR_BUTTON_ICON_SIZE }, badge: { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND } };
let closure_7 = createStyles.createStyles(obj);
let obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/title_bar/native/ConjureYouBarButton.tsx");

export default noop.memo(function ConjureYouBarButton(hasNameplate) {
  hasNameplate = hasNameplate.hasNameplate;
  const tmp = closure_7();
  const tmp4 = useConjureWandStatusDefault();
  const hasBadge = tmp4.hasBadge;
  ({ working, accessibilityLabel } = tmp4);
  const isFocused = hasBadge(1510).useIsFocused();
  const ref = noop.useRef(null);
  useConjureCopyTooltipDefault(ref, { focused: isFocused, position: "top" });
  items = [hasBadge];
  const items1 = [hasBadge];
  const callback = noop.useCallback(() => {
    const obj = { location: AnalyticsLocationDefault.YOU_BAR, button: "conjure", hasDotBadge: hasBadge };
    trackNavButtonClickedDefault(obj);
    openConjureProjectsSheetDefault();
  }, items);
  const obj2 = { ref, collapsable: false, children: null };
  const callback1 = noop.useCallback(() => {
    const obj = { location: AnalyticsLocationDefault.YOU_BAR, button: "conjure", hasDotBadge: hasBadge, gesture: "long_press" };
    trackNavButtonClickedDefault(obj);
    confirmConjureYouBarPinDefault(false);
  }, items1);
  const obj3 = { hasNameplate, icon: null, hasBadge: null, badgeStyle: null, onPress: null, onLongPress: null, accessibilityLabel: null };
  let obj = hasBadge(1510);
  const tmp5 = hasBadge;
  if (working) {
    const obj4 = { size: YOU_BAR_BUTTON_ICON_SIZE, paused: !isFocused };
    let tmp11Result = jsx(ConjureWorkingWandDefault, { size: YOU_BAR_BUTTON_ICON_SIZE, paused: !isFocused });
  } else {
    const obj5 = { size: "custom", style: tmp.icon, color: null };
    let str;
    if (hasNameplate) {
      str = "white";
    }
    obj5.color = str;
    tmp11Result = jsx(tmp5(11172).MagicWandIcon, { size: "custom", style: tmp.icon, color: null });
  }
  obj3.icon = tmp11Result;
  obj3.hasBadge = hasBadge;
  obj3.badgeStyle = tmp.badge;
  obj3.onPress = callback;
  let tmp16;
  if (hasNameplate.canUnpin) {
    tmp16 = callback1;
  }
  obj3.onLongPress = tmp16;
  obj3.accessibilityLabel = accessibilityLabel;
  obj2.children = jsx(YouBarButtonDefault, { hasNameplate, icon: null, hasBadge: null, badgeStyle: null, onPress: null, onLongPress: null, accessibilityLabel: null });
  return <View ref={ref} collapsable={false}>{null}</View>;
});