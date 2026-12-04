// === Module 14804: UserProfileReorderActionSheet ===

// Module 14804 (UserProfileReorderActionSheet)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1113 */;
import Text_Text from "Text/Text" /* 5736 */;
import BottomSheetModal from "BottomSheetModal" /* 6963 */;
import ActionSheet from "ActionSheet" /* 7675 */;
import SortableGestureDetector from "SortableGestureDetector" /* 14805 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5218);
const obj2 = { content: { gap: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_8 } };
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileReorderActionSheet.tsx");

export default function UserProfileReorderActionSheet(arg0) {
  ({ children: require, returnFocusRef } = arg0);
  ({ dismissAccessibilityLabel, renderDragPreview, onDragEnd } = arg0);
  dependencyMap = closure_6();
  const bottom = returnFocusRef(1633)().bottom;
  items = [returnFocusRef];
  const effect = bottom.useEffect(() => () => require("setAccessibilityFocus").setAccessibilityFocus({ ref, delay: 100 }), items);
  let obj = {
    scrollable: true,
    startExpanded: true,
    dismissAccessibilityLabel,
    children: closure_4(SortableGestureDetector.SortableGestureDetector, {
      renderDragPreview,
      onDragEnd,
      children(arg0) {
        ({ scrollerRef, onScroll } = arg0);
        const obj = { ref: scrollerRef, onScroll, contentContainerStyle: null, children: null };
        items = [content.content, { paddingBottom: bottom }];
        obj.contentContainerStyle = items;
        const obj3 = { variant: "body-sm/medium", color: "text-subtle", children: null };
        const intl = util.intl;
        obj3.children = intl.string(util.t["S7X7/T"]);
        const items1 = [React4(Text_Text.Text, obj3), closure_1_0];
        obj.children = items1;
        return hasOwnProperty(BottomSheetModal.BottomSheetScrollView, obj);
      }
    })
  };
  return closure_4(ActionSheet.ActionSheet, obj);
};