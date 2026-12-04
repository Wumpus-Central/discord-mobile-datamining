// === Module 14889: useBoardWidgets ===

// Module 14889 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 14767 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 14890 */;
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