// discord_app/modules/search/native/hooks/useSearchResultsNavigationFocused.tsx
import Link from "../../../../../_runtime/01507_Link.js";
import NavigationRouteUtils from "../../../main_tabs_v2/helpers/NavigationRouteUtils.native.tsx";
import useChatLayoutDefault from "../../../chat/native/useChatLayout.tsx";
import SwipeForMemberListContext from "../../../main_tabs_v2/native/channel/SwipeForMemberListContext.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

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
}
