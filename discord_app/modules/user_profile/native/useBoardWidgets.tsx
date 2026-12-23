// === Module 15468: useBoardWidgets ===

// Module 15468 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 15391 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 15469 */;
import noop from "module_19" /* 19 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/useBoardWidgets.tsx");

export function useBoardWidgets(currentUserId) {
  const tmp = useUserProfileWidgetsDefault(currentUserId);
  closure_0 = tmp;
  items = [tmp];
  return noop.useMemo(() => closure_0.filter(BoardWidgetUtils.isBoardWidget), items);
}