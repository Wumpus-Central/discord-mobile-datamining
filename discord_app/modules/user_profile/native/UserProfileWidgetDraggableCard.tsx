// discord_app/modules/user_profile/native/UserProfileWidgetDraggableCard.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef1658 from "../../../../_runtime/metro/01658__.js";
import Card from "../../../design/components/Card/native/Card.native.tsx";
import DragHandle from "../../../design/components/DragHandle/native/DragHandle.native.tsx";
import LegacyBaseButton from "../../../../_runtime/06993_LegacyBaseButton.js";
import useSortable from "../../../design/components/DragAndDrop/native/useSortable.native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5218);
let obj = {
  handleCard: { flexDirection: "row", alignItems: "stretch", overflow: "hidden" },
  dragHandleWrapper: { flexDirection: "row", alignItems: "stretch", flexGrow: 0, flexShrink: 1 },
  dragHandle: { minWidth: 40, height: "100%" },
  handleCardContent: {
    flexGrow: 0,
    flexShrink: 1,
    flexBasis: "100%",
    padding: nativeDefault.space.PX_16,
    paddingStart: nativeDefault.space.PX_4,
  },
};
let closure_6 = createStyles.createStyles(obj);
const memoResult = noop.memo(function UserProfileWidgetDraggableCardBase(children) {
  return React4(Card.Card, { radius: 12, draggable: true, children: children.children });
});
const metroImportDefault = memoResult;
let obj3 = {
  flexGrow: 0,
  flexShrink: 1,
  flexBasis: "100%",
  padding: nativeDefault.space.PX_16,
  paddingStart: nativeDefault.space.PX_4,
};
const memoResult1 = noop.memo(function UserProfileWidgetHandleDraggableCard(arg0) {
  ({ handleGesture, children } = arg0);
  const tmp = closure_6();
  const obj = { radius: 12, padding: "none", style: tmp.handleCard, children: null };
  const obj2 = { gesture: handleGesture, children: null };
  const obj3 = {
    style: tmp.dragHandleWrapper,
    children: React4(DragHandle.DragHandle, { stretch: true, borderRadius: 0, style: tmp.dragHandle }),
  };
  obj2.children = React4(View, obj3);
  items = [React4(LegacyBaseButton.GestureDetector, obj2), React4(View, { style: tmp.handleCardContent, children })];
  obj.children = items;
  return hasOwnProperty(Card.Card, obj);
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetDraggableCard.tsx");

export default noop.memo(function UserProfileWidgetDraggableCard(arg0) {
  ({ id, children } = arg0);
  const obj2 = {};
  const merged = Object.assign(useSortable.useSortable(id).animatedWrapperProps);
  obj2.children = React4(memoResult, { children });
  return React4(_modDef1658.View, obj2);
});
export const UserProfileWidgetDraggableCardBase = memoResult;
export const UserProfileWidgetHandleDraggableCard = memoResult1;
