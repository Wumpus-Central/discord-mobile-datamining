// discord_app/modules/conjure/title_bar/native/ConjureYouBarButton.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsLocationDefault from "../../../app_analytics/AnalyticsLocation.tsx";
import useConjureWandStatusDefault from "useConjureWandStatus.tsx";
import useConjureCopyTooltipDefault from "../../remix/native/useConjureCopyTooltip.tsx";
import ConjureWorkingWandDefault from "ConjureWorkingWand.tsx";
import openConjureProjectsSheetDefault from "../../projects/native/openConjureProjectsSheet.tsx";
import confirmConjureYouBarPinDefault from "confirmConjureYouBarPin.tsx";
import trackNavButtonClickedDefault from "../../../main_tabs_v2/native/utils/trackNavButtonClicked.tsx";
import YouBarButtonDefault from "../../../main_tabs_v2/native/you_bar/YouBarButton.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = fn;
const View = fn(17).View;
const YOU_BAR_BUTTON_ICON_SIZE = fn(12349).YOU_BAR_BUTTON_ICON_SIZE;
const jsx = fn(21).jsx;
const createStyles = fn(5398);
let obj = {
  icon: { width: YOU_BAR_BUTTON_ICON_SIZE, height: YOU_BAR_BUTTON_ICON_SIZE },
  badge: { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND },
};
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
    const obj = {
      location: AnalyticsLocationDefault.YOU_BAR,
      button: "conjure",
      hasDotBadge: hasBadge,
      gesture: "long_press",
    };
    trackNavButtonClickedDefault(obj);
    confirmConjureYouBarPinDefault(false);
  }, items1);
  const obj3 = {
    hasNameplate,
    icon: null,
    hasBadge: null,
    badgeStyle: null,
    onPress: null,
    onLongPress: null,
    accessibilityLabel: null,
  };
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
  obj2.children = jsx(YouBarButtonDefault, {
    hasNameplate,
    icon: null,
    hasBadge: null,
    badgeStyle: null,
    onPress: null,
    onLongPress: null,
    accessibilityLabel: null,
  });
  return (
    <View ref={ref} collapsable={false}>
      {null}
    </View>
  );
});
