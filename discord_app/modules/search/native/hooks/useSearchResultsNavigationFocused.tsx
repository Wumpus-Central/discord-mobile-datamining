// === Module 19929: useSearchResultsNavigationFocused ===

// Module 19929 (useSearchResultsNavigationFocused)
import Link from "Link" /* 1510 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5541 */;
import useChatLayoutDefault from "useChatLayout" /* 5545 */;
import SwipeForMemberListContext from "SwipeForMemberListContext" /* 13856 */;
import noop from "module_19" /* 19 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/native/hooks/useSearchResultsNavigationFocused.tsx");

export default function useSearchResultsNavigationFocused() {
  const currentNavigationRouteName = NavigationRouteUtils.useCurrentNavigationRouteName();
  const context = noop.useContext(SwipeForMemberListContext.SwipeForMemberListContext);
  let isFocused = Link.useIsFocused();
  let isChatLockedOpen = useChatLayoutDefault().isChatLockedOpen;
  let tmp6 = null != NavigationRouteUtils.coerceChannelRoute({ name: currentNavigationRouteName });
  if (!tmp6) {
    if (isChatLockedOpen) {
      const obj4 = { name: currentNavigationRouteName };
      isChatLockedOpen = null != NavigationRouteUtils.coerceGuildsRoute(obj4);
      const tmpResult = NavigationRouteUtils;
    }
    tmp6 = isChatLockedOpen;
  }
  if (null != context) {
    isFocused = context.isPanelActive && tmp6;
    const tmp7 = context.isPanelActive && tmp6;
  }
  return isFocused;
};