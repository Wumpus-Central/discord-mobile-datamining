// === Module 19634: ConjureChatHeader ===

// Module 19634 (ConjureChatHeader)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1114 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import ArrowLargeLeftIcon from "ArrowLargeLeftIcon" /* 7055 */;
import AnimatedPressableOpacityDefault from "AnimatedPressableOpacity" /* 15332 */;
import noop from "module_19" /* 19 */;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const sum = nativeDefault.space.PX_48 + nativeDefault.space.PX_8;
const PX_40 = nativeDefault.space.PX_40;
const hitSlop = nativeDefault.space.PX_4 / 2;
const createStyles = fn(5398);
let closure_9 = createStyles.createStyles((arg0) => {
  const obj = { header: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, flexShrink: 0, minHeight: arg0 + sum, paddingTop: arg0 + nativeDefault.space.PX_4, paddingBottom: nativeDefault.space.PX_4, paddingHorizontal: nativeDefault.space.PX_8 }, action: null, center: { flex: 1, minWidth: 0, alignItems: "center", justifyContent: "center" } };
  const size = { width: PX_40, height: PX_40, alignItems: "center", justifyContent: "center" };
  obj.action = size;
  return obj;
});
let size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureChatHeader.tsx");

export default function ConjureChatHeader(arg0) {
  ({ center, rightAction, onBack } = arg0);
  const tmp = closure_9(useSafeAreaInsetsDefault().top);
  const obj = { style: tmp.header, children: null };
  const obj2 = { style: tmp.action, hitSlop, onPress: onBack, accessibilityRole: "button", accessibilityLabel: null, children: null };
  const intl = util.intl;
  obj2.accessibilityLabel = intl.string(util.t["13/7kX"]);
  const tmp2 = AnimatedPressableOpacityDefault;
  obj2.children = React4(ArrowLargeLeftIcon.ArrowLargeLeftIcon, { size: "md", color: nativeDefault.colors.INTERACTIVE_ICON_DEFAULT });
  items = [React4(tmp2, obj2), React4(View, { style: tmp.center, children: center }), React4(View, { style: tmp.action, children: rightAction })];
  obj.children = items;
  return hasOwnProperty(View, obj);
};
export const CONJURE_EDITOR_HEADER_HEIGHT = sum;