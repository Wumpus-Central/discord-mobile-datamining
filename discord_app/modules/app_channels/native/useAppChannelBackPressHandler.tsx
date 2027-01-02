// === Module 20014: useAppChannelBackPressHandler ===

// Module 20014 (useAppChannelBackPressHandler)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import RootNavigationRef from "RootNavigationRef" /* 5544 */;
import useChatLayout from "useChatLayout" /* 5547 */;
import conjureDMAppChannel from "conjureDMAppChannel" /* 7908 */;
import noop from "module_19" /* 19 */;

require = fn;
const ChannelTypes = fn(1071).ChannelTypes;
const size = fn(2);
const result = size.fileFinishedImporting("modules/app_channels/native/useAppChannelBackPressHandler.tsx");

export default function useAppChannelBackPressHandler(channel) {
  channel = channel.channel;
  ({ isActive, isChatOpen } = channel);
  if (isChatOpen === undefined) {
    isChatOpen = false;
  }
  const onCloseChat = channel.onCloseChat;
  let tmp = channel.type === ChannelTypes.DM;
  if (tmp) {
    tmp = !channel(onCloseChat[2]).isDMAppChannelOpenedFromPin(channel.id);
    let obj = channel(onCloseChat[2]);
  }
  items = [, , , ];
  ({ id: arr[0], type: arr[1] } = channel);
  items[2] = isChatOpen;
  items[3] = onCloseChat;
  const callback = noop.useCallback(() => {
    const rootNavigationRef = RootNavigationRef.getRootNavigationRef();
    let currentRoute;
    if (rootNavigationRef != null) {
      currentRoute = rootNavigationRef.getCurrentRoute();
    }
    const tmpResult = useChatLayout;
    let coerceChannelRouteResult = NavigationRouteUtils.coerceChannelRoute(currentRoute);
    const tmpResult5 = NavigationRouteUtils;
    if (tmp5) {
      coerceChannelRouteResult = NavigationRouteUtils.coerceGuildsRoute(currentRoute);
      const tmpResult6 = NavigationRouteUtils;
    }
    let tmp6 = null != coerceChannelRouteResult;
    if (tmp6) {
      const params = coerceChannelRouteResult.params;
      let channelId;
      if (params != null) {
        channelId = params.channelId;
      }
      tmp6 = channelId === channel.id;
    }
    if (!tmp6) {
      return tmp6;
    } else {
      let tmp9 = isChatOpen;
      if (!isChatOpen) {
        let flag = channel.type === ChannelTypes.DM;
        if (flag) {
          flag = !conjureDMAppChannel.isDMAppChannelOpenedFromPin(channel.id);
          const tmpResult7 = conjureDMAppChannel;
        }
        if (flag) {
          conjureDMAppChannel.closeDMAppChannel(channel.id);
          flag = true;
          const tmpResult8 = conjureDMAppChannel;
        }
      } else {
        tmp9 = onCloseChat;
      }
      tmp9 = tmp9();
      flag = true;
    }
    tmp5 = null == coerceChannelRouteResult && tmpResult.getChatLayout().isChatLockedOpen;
  }, items);
  if (isActive) {
    if (isChatOpen) {
      isChatOpen = null != onCloseChat;
    }
    if (!isChatOpen) {
      isChatOpen = tmp;
    }
    isActive = isChatOpen;
  }
  isChatOpen(onCloseChat[6])(callback, isActive);
};