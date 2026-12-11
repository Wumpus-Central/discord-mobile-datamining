// discord_app/modules/user_profile/native/UserProfileReorderActionSheet.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import BottomSheetModal from "../../../../_runtime/06990_BottomSheetModal.js";
import ActionSheet from "../../../design/components/Sheet/native/ActionSheet.native.tsx";
import SortableGestureDetector from "../../../design/components/DragAndDrop/native/SortableGestureDetector.native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5238);
const obj2 = { content: { paddingTop: nativeDefault.space.PX_8 }, description: null };
let obj3 = { paddingTop: nativeDefault.space.PX_8 };
obj2.description = { marginBottom: nativeDefault.space.PX_12 };
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileReorderActionSheet.tsx");

export default function UserProfileReorderActionSheet(arg0) {
  ({ children: require, returnFocusRef } = arg0);
  ({ dismissAccessibilityLabel, renderDragPreview, onDragEnd } = arg0);
  dependencyMap = closure_6();
  const bottom = returnFocusRef(1634)().bottom;
  const ref = bottom.useRef(undefined);
  const ref1 = bottom.useRef(undefined);
  items = [returnFocusRef];
  const effect = bottom.useEffect(
    () => () => require("setAccessibilityFocus").setAccessibilityFocus({ ref, delay: 100 }),
    items,
  );
  let obj = {
    scrollable: true,
    startExpanded: true,
    dismissAccessibilityLabel,
    simultaneousHandlers: ref,
    waitFor: ref1,
    children: closure_4(SortableGestureDetector.SortableGestureDetector, {
      longPressGestureRef: ref,
      panGestureRef: ref1,
      gap: 16,
      listInsets: { top: 32, bottom: 64 },
      renderDragPreview,
      onDragEnd,
      children(arg0) {
        ({ scrollerRef, onScroll } = arg0);
        const obj = { ref: scrollerRef, onScroll, contentContainerStyle: null, children: null };
        items = [closure_2.content, { paddingBottom: bottom }];
        obj.contentContainerStyle = items;
        const obj3 = { variant: "body-sm/medium", color: "text-subtle", style: closure_2.description, children: null };
        const intl = util.intl;
        obj3.children = intl.string(util.t["S7X7/T"]);
        const items1 = [React4(Text_Text.Text, obj3), closure_1_0];
        obj.children = items1;
        return hasOwnProperty(BottomSheetModal.BottomSheetScrollView, obj);
      },
    }),
  };
  return closure_4(ActionSheet.ActionSheet, obj);
}
