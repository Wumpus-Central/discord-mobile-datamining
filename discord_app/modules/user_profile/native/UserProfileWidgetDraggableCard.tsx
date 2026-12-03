// discord_app/modules/user_profile/native/UserProfileWidgetDraggableCard.tsx
import _modDef1657 from "../../../../_runtime/metro/01657__.js";
import Card from "../../../design/components/Card/native/Card.native.tsx";
import useSortable from "../../../design/components/DragAndDrop/native/useSortable.native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
const memoResult = noop.memo(function UserProfileWidgetDraggableCardBase(children) {
  return jsx(Card.Card, { radius: 12, draggable: true, children: children.children });
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetDraggableCard.tsx");

export default noop.memo(function UserProfileWidgetDraggableCard(arg0) {
  ({ id, children } = arg0);
  const obj2 = {};
  const merged = Object.assign(useSortable.useSortable(id).animatedWrapperProps);
  obj2.children = <memoResult>{children}</memoResult>;
  return jsx(_modDef1657.View, {});
});
export const UserProfileWidgetDraggableCardBase = memoResult;
