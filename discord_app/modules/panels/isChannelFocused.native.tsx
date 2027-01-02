// discord_app/modules/panels/isChannelFocused.native.tsx
import RootNavigationRef from "../main_tabs_v2/RootNavigationRef.native.tsx";
import getInitialNavigationStateDefault from "../main_tabs_v2/native/getInitialNavigationState.tsx";
import useChatLayout from "../chat/native/useChatLayout.tsx";
import getChannelDetailsFromRouteDefault from "../navigation/native/getChannelDetailsFromRoute.tsx";
import hasSecondaryViewChatDefault from "../app_channels/hasSecondaryViewChat.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import noop from "../../../_runtime/metro/00019__.js";
import ChannelRTCStore from "../calls/ChannelRTCStore.tsx";
import NavigationHistoryStore from "../main_tabs_v2/native/NavigationHistoryStore.tsx";
import VoicePanelStore from "../voice_panel/VoicePanelStore.tsx";

const useChatLayoutDefault = useChatLayout;

const NavigationRouteUtils = params(5543);
require = fn;
function getFocusedChannelId() {
  let params = require;
  let paramsResult2 = dependencyMap;
  const rootNavigationRef = RootNavigationRef.getRootNavigationRef();
  const isChatLockedOpen = useChatLayout.getChatLayout().isChatLockedOpen;
  let tmp2 = null;
  if (null != rootNavigationRef) {
    if (rootNavigationRef.isReady()) {
      const rootState = rootNavigationRef.getRootState();
      const result = NavigationRouteUtils.coerceChannelSecondaryViewChatRoute(rootState.routes[rootState.index]);
      let channelId;
      if (result != tmp2) {
        channelId = result.params.channelId;
      }
      if (tmp2 != channelId) {
        return channelId;
      } else {
        return _slicedToArray(
          getChannelDetailsFromRouteDefault(rootNavigationRef.getCurrentRoute(), isChatLockedOpen),
          2,
        )[1];
      }
      const paramsResult = NavigationRouteUtils;
    }
  }
  if (tmp2 !== c10) {
    return c10;
  } else {
    const tmp20 = getInitialNavigationStateDefault();
    let routes2 = NavigationRouteUtils;
    let tmp9;
    if (tmp20 != tmp2) {
      const routes = tmp20.routes;
      if (routes != tmp2) {
        let num2;
        if (tmp20 != tmp2) {
          num2 = tmp20.index;
        }
        if (num2 == tmp2) {
          num2 = 0;
        }
        tmp9 = routes[num2];
      }
    }
    let num3 = routes2.coerceMainRoute(tmp9);
    if (tmp2 == num3) {
      c10 = tmp10;
    } else {
      routes2 = NavigationRouteUtils;
      if (!isChatLockedOpen) {
        state = num3.state;
        let tmp11;
        if (state != tmp2) {
          const routes3 = state.routes;
          if (routes3 != tmp2) {
            state2 = num3.state;
            let num4;
            if (state2 != tmp2) {
              num4 = state2.index;
            }
            if (num4 == tmp2) {
              num4 = 0;
            }
            tmp11 = routes3[num4];
          }
        }
        const coerceChannelRouteResult = routes2.coerceChannelRoute(tmp11);
        if (tmp2 != coerceChannelRouteResult) {
          const params2 = coerceChannelRouteResult.params;
          let channelId1;
          if (params2 != tmp2) {
            channelId1 = params2.channelId;
          }
          tmp10 = channelId1;
        }
      }
    }
    const state3 = num3.state;
    let tmp14;
    if (state3 != tmp2) {
      const routes4 = state3.routes;
      if (routes4 != tmp2) {
        const state4 = num3.state;
        num3 = undefined;
        if (state4 != tmp2) {
          num3 = state4.index;
        }
        if (num3 == tmp2) {
          num3 = 0;
        }
        tmp14 = routes4[num3];
      }
    }
    const coerceTabsRouteResult = routes2.coerceTabsRoute(tmp14);
    if (tmp2 != coerceTabsRouteResult) {
      params = NavigationRouteUtils.coerceGuildsRoute;
      routes2 = coerceTabsRouteResult.state;
      let tmp17;
      if (routes2 != tmp2) {
        routes2 = routes2.routes;
        if (routes2 != tmp2) {
          num3 = coerceTabsRouteResult.state;
          let num5;
          if (num3 != tmp2) {
            num5 = num3.index;
          }
          if (num5 == tmp2) {
            num5 = 0;
          }
          tmp17 = routes2[num5];
        }
      }
      paramsResult2 = params(tmp17);
      if (tmp2 != paramsResult2) {
        params = paramsResult2.params;
        tmp2 = params == tmp2;
        paramsResult2 = undefined;
        if (!tmp2) {
          paramsResult2 = params.channelId;
        }
        tmp10 = paramsResult2;
      }
      const paramsResult1 = NavigationRouteUtils;
    }
  }
}
const isAppChannelChatPanelOpen = fn(9311).isAppChannelChatPanelOpen;
const CHANNEL_PREFIX = fn(11609).CHANNEL_PREFIX;
let c10 = null;
const size = fn(2);
let result = size.fileFinishedImporting("modules/panels/isChannelFocused.native.tsx");

export { getFocusedChannelId };
export function isChannelFocused() {
  return null != getFocusedChannelId();
}
export function useIsChannelFocused() {
  const tmp = _slicedToArray(
    noop.useState(() => null != getFocusedChannelId()),
    2,
  );
  closure_0 = tmp[1];
  items = [useChatLayoutDefault()];
  const effect = noop.useEffect(() => {
    closure_0(null != getFocusedChannelId());
  }, items);
  const effect1 = noop.useEffect(() => {
    function handleStateChange() {
      rootNavigationRef(null != getFocusedChannelId());
    }
    const rootNavigationRef = closure_0(dependencyMap[8]).getRootNavigationRef();
    if (null != rootNavigationRef) {
      rootNavigationRef.addListener("state", handleStateChange);
      return () => {
        rootNavigationRef.removeListener("state", handleStateChange);
      };
    }
    const obj = closure_0(dependencyMap[8]);
  }, []);
  return tmp[0];
}
export function isChannelFocusedForReadStateAck(channelId, arg1) {
  if (ChannelRTCStore.getChatOpen(channelId)) {
    return true;
  } else {
    state = VoicePanelStore.getState();
    if (state.isVoicePanelFullscreen()) {
      return false;
    } else if (hasSecondaryViewChatDefault(channelId)) {
      if (isAppChannelChatPanelOpen(channelId)) {
        if (getFocusedChannelId() === channelId) {
          return true;
        }
      }
      const rootNavigationRef = RootNavigationRef.getRootNavigationRef();
      let tmp14 = null != rootNavigationRef && rootNavigationRef.isReady();
      if (tmp14) {
        const rootState = rootNavigationRef.getRootState();
        const result = NavigationRouteUtils.coerceChannelSecondaryViewChatRoute(rootState.routes[rootState.index]);
        channelId = undefined;
        if (result != null) {
          channelId = result.params.channelId;
        }
        tmp14 = channelId === channelId;
        const tmp12Result = NavigationRouteUtils;
      }
      return tmp14;
    } else if (getFocusedChannelId() === channelId) {
      return true;
    } else {
      if (null != arg1) {
        const lastFocusedTimestampForHistoryItem = NavigationHistoryStore.getLastFocusedTimestampForHistoryItem(
          CHANNEL_PREFIX + channelId,
        );
        if (null != lastFocusedTimestampForHistoryItem) {
          if (lastFocusedTimestampForHistoryItem >= arg1) {
            return true;
          }
        }
      }
      return false;
    }
  }
}
