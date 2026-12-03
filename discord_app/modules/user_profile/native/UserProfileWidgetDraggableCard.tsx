// === Module 14730: UserProfileWidgetDraggableCard ===

// Module 14730 (UserProfileWidgetDraggableCard)
import _modDef1657 from "module_1657" /* 1657 */;
import Card from "Card" /* 6761 */;
import useSortable from "useSortable" /* 14731 */;
import noop from "module_19" /* 19 */;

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