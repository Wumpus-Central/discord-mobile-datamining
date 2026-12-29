// === Module 19599: ConjureProjectHeaderTitle ===

// Module 19599 (ConjureProjectHeaderTitle)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import Text_Text from "Text/Text" /* 5926 */;
import ConjureProjectIconDefault from "ConjureProjectIcon" /* 11303 */;
import AnimatedPressableOpacityDefault from "AnimatedPressableOpacity" /* 15222 */;
import noop from "module_19" /* 19 */;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5398);
let obj2 = { row: { flex: 1, marginEnd: nativeDefault.space.PX_8, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_8 }, titles: { flex: 1, minWidth: 0, justifyContent: "center" }, titleText: { flexShrink: 1 } };
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectHeaderTitle.tsx");

export default function ConjureProjectHeaderTitle(onPress) {
  ({ project, title } = onPress);
  const tmp = closure_6();
  if (null == project) {
    const obj = { accessibilityRole: "header", lineClamp: 1, maxFontSizeMultiplier: 2, variant: "body-md/medium", color: "text-default", style: tmp.titleText, children: title };
    return React4(Text_Text.Text, obj);
  } else {
    const intl = util.intl;
    const stringResult = intl.string(_modDef4499.wU9cFe);
    const obj2 = { style: tmp.row, onPress: onPress.onPress, accessibilityRole: "button", accessibilityLabel: null, accessibilityHint: null, children: null };
    const _HermesInternal = HermesInternal;
    obj2.accessibilityLabel = "" + title + ", " + stringResult;
    const intl2 = util.intl;
    obj2.accessibilityHint = intl2.string(util.t.hd0b7t);
    const obj3 = { project, size: "list" };
    items = [React4(ConjureProjectIconDefault, obj3), ];
    const obj4 = { style: tmp.titles, children: null };
    const obj5 = { lineClamp: 1, maxFontSizeMultiplier: 2, variant: "body-sm/semibold", color: "text-default", children: title };
    const items1 = [React4(Text_Text.Text, obj5), ];
    const obj6 = { lineClamp: 1, maxFontSizeMultiplier: 2, variant: "body-xs/medium", color: "text-muted", children: stringResult };
    items1[1] = React4(Text_Text.Text, obj6);
    obj4.children = items1;
    items[1] = hasOwnProperty(View, obj4);
    obj2.children = items;
    return hasOwnProperty(AnimatedPressableOpacityDefault, obj2);
  }
};