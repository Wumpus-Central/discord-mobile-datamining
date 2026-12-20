// === Module 19379: ConjureChatHeader ===

// Module 19379 (ConjureChatHeader)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1114 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1636 */;
import ArrowLargeLeftIcon from "ArrowLargeLeftIcon" /* 6956 */;
import ClientThemesOverrides from "ClientThemesOverrides" /* 9182 */;
import AnimatedPressableOpacityDefault from "AnimatedPressableOpacity" /* 14987 */;
import noop from "module_19" /* 19 */;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const PX_48 = nativeDefault.space.PX_48;
const createStyles = fn(5299);
let closure_7 = createStyles.createStyles((paddingTop) => {
  const obj = { header: { flexDirection: "row", alignItems: "center", flexShrink: 0, minHeight: paddingTop + PX_48, paddingTop, paddingStart: nativeDefault.space.PX_8, paddingEnd: nativeDefault.space.PX_16 }, back: null };
  const obj2 = { flexDirection: "row", alignItems: "center", flexShrink: 0, minHeight: paddingTop + PX_48, paddingTop, paddingStart: nativeDefault.space.PX_8, paddingEnd: nativeDefault.space.PX_16 };
  obj.back = { padding: nativeDefault.space.PX_8 };
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureChatHeader.tsx");

export default function ConjureChatHeader(arg0) {
  ({ title, actions, onBack } = arg0);
  const tmp = closure_7(useSafeAreaInsetsDefault().top);
  const obj2 = { style: null, children: null };
  items = [tmp.header, ClientThemesOverrides.useGradientTop()];
  obj2.style = items;
  const obj3 = { style: tmp.back, onPress: onBack, accessibilityRole: "button", accessibilityLabel: null, children: null };
  const intl = util.intl;
  obj3.accessibilityLabel = intl.string(util.t["13/7kX"]);
  const tmp2 = AnimatedPressableOpacityDefault;
  obj3.children = React4(ArrowLargeLeftIcon.ArrowLargeLeftIcon, { size: "md", color: nativeDefault.colors.INTERACTIVE_ICON_DEFAULT });
  const items1 = [React4(tmp2, obj3), title, actions];
  obj2.children = items1;
  return hasOwnProperty(View, obj2);
};
export const CONJURE_EDITOR_HEADER_HEIGHT = PX_48;