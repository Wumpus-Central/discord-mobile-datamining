// discord_app/modules/user_profile/native/UserProfileWidgetDraggableCard.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef1659 from "../../../../_runtime/metro/01659__.js";
import Card from "../../../design/components/Card/native/Card.native.tsx";
import DragHandle from "../../../design/components/DragHandle/native/DragHandle.native.tsx";
import LegacyBaseButton from "../../../../_runtime/07018_LegacyBaseButton.js";
import useSortable from "../../../design/components/DragAndDrop/native/useSortable.native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5238);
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
const memoResult = noop.memo(function UserProfileWidgetDraggableCardBase(isPreview) {
  let flag = isPreview.isPreview;
  if (flag === undefined) {
    flag = false;
  }
  ({ onLayout, disabled, accessibilityHint, accessibilityActions, onAccessibilityAction } = isPreview);
  const obj = {
    onLayout,
    disabled,
    accessibilityHint,
    accessibilityActions,
    onAccessibilityAction,
    draggable: true,
    radius: 12,
    variant: null,
    shadow: null,
    style: null,
    children: null,
  };
  let str = "primary";
  if (flag) {
    str = "surface-highest";
  }
  obj.variant = str;
  let str2;
  if (flag) {
    str2 = "high";
  }
  obj.shadow = str2;
  let obj2;
  if (flag) {
    obj2 = { minHeight: 170 };
  }
  obj.style = obj2;
  obj.children = isPreview.children;
  return React4(Card.Card, obj);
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

export default noop.memo(function UserProfileWidgetDraggableCard(isPreview) {
  let flag = isPreview.isPreview;
  ({ id, children } = isPreview);
  if (flag === undefined) {
    flag = false;
  }
  const sortable = useSortable.useSortable(id, isPreview.accessibilityLabel);
  const obj2 = {};
  const merged = Object.assign(sortable.animatedWrapperProps);
  const obj3 = { isPreview: flag };
  const merged1 = Object.assign(sortable.itemProps);
  obj3.children = children;
  obj2.children = React4(memoResult, obj3);
  return React4(_modDef1659.View, obj2);
});
export const UserProfileWidgetDraggableCardBase = memoResult;
export const UserProfileWidgetHandleDraggableCard = memoResult1;
