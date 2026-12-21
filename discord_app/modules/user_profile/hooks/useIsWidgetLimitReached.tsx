// === Module 16224: useIsWidgetLimitReached ===

// Module 16224 (useIsWidgetLimitReached)
import initialize from "initialize" /* 504 */;
import WidgetUtils from "WidgetUtils" /* 10914 */;
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 15273 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/hooks/useIsWidgetLimitReached.tsx");

export default function useIsWidgetLimitReached() {
  items = [AuthenticationStore];
  const stateFromStores = initialize.useStateFromStores(items, () => id.getId());
  const tmp2 = useUserProfileWidgetsDefault(stateFromStores);
  return WidgetUtils.isWidgetLimitReached(tmp2);
};