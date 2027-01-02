// discord_app/modules/app_channels/native/openChannelSecondaryViewChat.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import NavigationRouteUtils from "../../main_tabs_v2/helpers/NavigationRouteUtils.native.tsx";
import RootNavigationRef from "../../main_tabs_v2/RootNavigationRef.native.tsx";
import MessageManagerDefault from "../../messages/MessageManager.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../stores/ChannelStore.tsx";

const require = globalThis.__r;

require = fn;
function dismissChannelSecondaryViewChat(id) {
  closure_5(id);
  const rootNavigationRef = require("RootNavigationRef").getRootNavigationRef();
  _require = id;
  const obj = require("RootNavigationRef");
  const tmp2 = _require;
  const rootNavigationRef1 = require("RootNavigationRef").getRootNavigationRef();
  let num = -1;
  if (null != rootNavigationRef1) {
    num = -1;
    if (rootNavigationRef1.isReady()) {
      const routes = rootNavigationRef1.getRootState().routes;
      num = routes.findIndex((item) => {
        const result = NavigationRouteUtils.coerceChannelSecondaryViewChatRoute(item);
        let channelId;
        if (result != null) {
          channelId = result.params.channelId;
        }
        return channelId === closure_0;
      });
    }
  }
  if (null != rootNavigationRef) {
    if (-1 !== num) {
      const rootState = rootNavigationRef.getRootState();
      const obj2 = {};
      const StackActions = tmp2(1510).StackActions;
      const merged = Object.assign(StackActions.pop(rootState.routes.length - num));
      obj2.target = rootState.key;
      rootNavigationRef.dispatch(obj2);
    }
  }
  const obj3 = require("RootNavigationRef");
}
const AppChannelChatPanelStore = fn(9311);
({ closeAppChannelChatPanel: hasOwnProperty, openAppChannelChatPanel: closure_6 } = AppChannelChatPanelStore);
const Constants = fn(1071);
({ ChannelTypes: metroImportDefault, ME: closure_8 } = Constants);
const size = fn(2);
let result = size.fileFinishedImporting("modules/app_channels/native/openChannelSecondaryViewChat.tsx");

export default function openChannelSecondaryViewChat(guildId, channelId) {
  let tmp2 = null;
  if (guildId !== closure_8) {
    tmp2 = guildId;
  }
  const messages = MessageManagerDefault.fetchMessages({ guildId: tmp2, channelId });
  _require = guildId;
  importDefault = channelId;
  let basicChannel = ChannelStore.getBasicChannel(channelId);
  if (basicChannel == null) {
    basicChannel = ChannelStore.getChannel(channelId);
  }
  let type;
  if (basicChannel != null) {
    type = basicChannel.type;
  }
  if (!closure_6(channelId, obj4)) {
    const result = require("RootNavigationRef").runWhenRootNavigationReady(() => {
      const rootNavigationRef = RootNavigationRef.getRootNavigationRef();
      if (rootNavigationRef != null) {
        const obj2 = { guildId, channelId };
        rootNavigationRef.navigate("channel-secondary-view-chat", obj2, { pop: true });
      }
    });
    const obj5 = require("RootNavigationRef");
  }
  let obj2 = { guildId: tmp2, channelId };
  obj4 = { queueIfUnmounted: type === constants.GUILD_APP };
}
export function getChannelSecondaryViewChatIndex(channelId) {
  _require = channelId;
  const rootNavigationRef = require("RootNavigationRef").getRootNavigationRef();
  let num = -1;
  if (null != rootNavigationRef) {
    num = -1;
    if (rootNavigationRef.isReady()) {
      const routes = rootNavigationRef.getRootState().routes;
      num = routes.findIndex((item) => {
        const result = NavigationRouteUtils.coerceChannelSecondaryViewChatRoute(item);
        let channelId;
        if (result != null) {
          channelId = result.params.channelId;
        }
        return channelId === closure_0;
      });
    }
  }
  return num;
}
export function presentChannelSecondaryViewChat(guildId, channelId) {
  _require = guildId;
  closure_1 = channelId;
  let basicChannel = ChannelStore.getBasicChannel(channelId);
  if (basicChannel == null) {
    basicChannel = ChannelStore.getChannel(channelId);
  }
  let type;
  if (basicChannel != null) {
    type = basicChannel.type;
  }
  if (!closure_6(channelId, obj2)) {
    const result = require("RootNavigationRef").runWhenRootNavigationReady(() => {
      const rootNavigationRef = RootNavigationRef.getRootNavigationRef();
      if (rootNavigationRef != null) {
        const obj2 = { guildId, channelId };
        rootNavigationRef.navigate("channel-secondary-view-chat", obj2, { pop: true });
      }
    });
    const obj3 = require("RootNavigationRef");
  }
  obj2 = { queueIfUnmounted: type === constants.GUILD_APP };
}
export { dismissChannelSecondaryViewChat };
export function useDismissChannelSecondaryViewChatOnFrameDeepLink(channelId) {
  closure_0 = channelId;
  items = [channelId];
  const effect = noop.useEffect(() => {
    function handleFrameDeepLinkQueued(channelId) {
      if (channelId.channelId === handleFrameDeepLinkQueued) {
        dismissChannelSecondaryViewChat(tmp);
      }
    }
    if (null != handleFrameDeepLinkQueued) {
      const subscription = DispatcherDefault.subscribe("FRAME_DEEP_LINK_QUEUED", handleFrameDeepLinkQueued);
      return () => {
        DispatcherDefault.unsubscribe("FRAME_DEEP_LINK_QUEUED", handleFrameDeepLinkQueued);
      };
    }
  }, items);
}
