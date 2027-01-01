// === Module 15205: ConjureYouScreenButton ===

// Module 15205 (ConjureYouScreenButton)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1114 */;
import Link from "Link" /* 1510 */;
import _modDef4499 from "module_4499" /* 4499 */;
import MagicWandIcon from "MagicWandIcon" /* 11172 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 15206 */;
import useConjureCopyTooltipDefault from "useConjureCopyTooltip" /* 15209 */;
import YouScreenNavIconDefault from "YouScreenNavIcon" /* 15210 */;
import getIconSize from "getIconSize" /* 15211 */;
import ConjureWorkingWandDefault from "ConjureWorkingWand" /* 15213 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 15215 */;
import noop from "module_19" /* 19 */;

require = fn;
const View = fn(17).View;
const jsx = fn(21).jsx;
const createStyles = fn(5398);
let obj = { dot: { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND } };
let closure_6 = createStyles.createStyles(obj);
let obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/title_bar/native/ConjureYouScreenButton.tsx");

export default noop.memo(function ConjureYouScreenButton() {
  const tmp = closure_6();
  ({ working, hasBadge, accessibilityLabel } = useConjureWandStatusDefault());
  const tmp4 = useConjureWandStatusDefault();
  const isFocused = Link.useIsFocused();
  const ref = noop.useRef(null);
  useConjureCopyTooltipDefault(ref, { focused: isFocused, position: "top" });
  const obj2 = { ref, collapsable: false, children: null };
  const obj3 = { IconComponent: null, icon: null, accessibilityLabel: null, label: null, onPress: null, showRedDot: null, dotStyle: null };
  obj3.IconComponent = MagicWandIcon.MagicWandIcon;
  let tmp9Result;
  if (working) {
    const obj4 = { size: getIconSize.ICON_SIZE.md, paused: !isFocused };
    tmp9Result = jsx(ConjureWorkingWandDefault, { size: getIconSize.ICON_SIZE.md, paused: !isFocused });
    const tmp2Result = ConjureWorkingWandDefault;
  }
  obj3.icon = tmp9Result;
  obj3.accessibilityLabel = accessibilityLabel;
  const intl = util.intl;
  obj3.label = intl.string(_modDef4499.uk6jhJ);
  obj3.onPress = openConjureProjectsSheetDefault;
  obj3.showRedDot = hasBadge;
  obj3.dotStyle = tmp.dot;
  obj2.children = jsx(YouScreenNavIconDefault, { IconComponent: null, icon: null, accessibilityLabel: null, label: null, onPress: null, showRedDot: null, dotStyle: null });
  return <View ref={ref} collapsable={false}>{null}</View>;
});