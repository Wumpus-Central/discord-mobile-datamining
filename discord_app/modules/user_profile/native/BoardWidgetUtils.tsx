// === Module 15097: BoardWidgetUtils ===

// Module 15097 (BoardWidgetUtils)
import UserProfileGameWidgetTypes from "UserProfileGameWidgetTypes" /* 7849 */;
import UserProfileApplicationWidgetTypes from "UserProfileApplicationWidgetTypes" /* 7851 */;
import UserProfileClipsGalleryWidgetTypes from "UserProfileClipsGalleryWidgetTypes" /* 7852 */;
import WidgetUtils from "WidgetUtils" /* 14979 */;
import size from "module_2" /* 2 */;

function isBoardWidget(widget) {
  let isGameWidgetResult = widget instanceof UserProfileApplicationWidgetTypes.ApplicationWidget;
  if (!isGameWidgetResult) {
    isGameWidgetResult = UserProfileGameWidgetTypes.isGameWidget(widget);
    const tmpResult = UserProfileGameWidgetTypes;
  }
  return isGameWidgetResult;
}
let result = size.fileFinishedImporting("modules/user_profile/native/BoardWidgetUtils.tsx");

export { isBoardWidget };
export function reorderBoardWidgets(dragIndex, dropIndex) {
  const result = WidgetUtils.reorderMovableWidgets(isBoardWidget, dragIndex, dropIndex);
}
export function hasClipsGalleryWidget(arr) {
  return arr.some((item) => item instanceof UserProfileClipsGalleryWidgetTypes.ClipsGalleryWidget);
}