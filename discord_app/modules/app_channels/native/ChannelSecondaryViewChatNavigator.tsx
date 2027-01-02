// discord_app/modules/app_channels/native/ChannelSecondaryViewChatNavigator.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import HeaderShared from "../../main_tabs_v2/native/shared_components/HeaderShared.tsx";
import ChannelContainer from "../../../components_native/ChannelContainer.tsx";
import ChatViewDefault from "../../chat/native/ChatView.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function ChannelSecondaryViewChatScreen(arg0) {
  ({ channelId, guildId } = arg0);
  const ref = noop.useRef(null);
  return jsx(ChannelContainer.ChannelContainer, {
    guildId,
    channelId,
    children: jsx(ChatViewDefault, {
      guildId,
      channelId,
      chatInputRef: noop.useRef(null),
      screenIndex: "channel-secondary-view-chat",
    }),
  });
}
const jsx = fn(21).jsx;
const NativeStackNavigator = fn(10894);
let closure_5 = NativeStackNavigator.createNativeStackNavigator();
const createStyles = fn(5398);
let obj3 = {
  header: {
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
  },
  actions: null,
};
let obj4 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj3.actions = { marginRight: nativeDefault.space.PX_16 };
let closure_6 = createStyles.createStyles(obj3);
const size = fn(2);
const result = size.fileFinishedImporting("modules/app_channels/native/ChannelSecondaryViewChatNavigator.tsx");

export default function ChannelSecondaryViewChatNavigator(navigation) {
  navigation = navigation.navigation;
  const params = navigation.route.params;
  const tmp = closure_6();
  dependencyMap = tmp;
  const tmp2 = params;
  const tmp4 = params(5539)();
  const accessibilityNativeStackOptions = navigation(7535).useAccessibilityNativeStackOptions();
  const channelId = params.channelId;
  items = [tmp.header];
  const header = accessibilityNativeStackOptions.useCallback((arg0) => {
    const obj2 = {};
    const merged = Object.assign(arg0);
    obj2.style = header.header;
    return HeaderShared.renderHeader(obj2);
  }, items);
  const items1 = [channelId, tmp, navigation, accessibilityNativeStackOptions, header];
  const memo = accessibilityNativeStackOptions.useMemo(() => {
    const obj = {
      header,
      headerTitle() {
        return channelId(params(actions[10]), {
          channelId,
          screenIndex: "channel-secondary-view-chat",
          isNavigationScreen: true,
        });
      },
      headerRight() {
        return channelId(params(actions[11]), {
          containerStyle: actions.actions,
          channelId,
          screenIndex: "channel-secondary-view-chat",
        });
      },
      headerLeft: HeaderShared.getRenderBackImage(navigation),
    };
    const merged = Object.assign(accessibilityNativeStackOptions);
    return obj;
  }, items1);
  let obj2 = { gradient: tmp4, children: null };
  const obj3 = {
    screenOptions: memo,
    children: channelId(header.Screen, {
      name: "chat",
      children() {
        return <ChannelSecondaryViewChatScreen channelId={params.channelId} guildId={params.guildId} />;
      },
    }),
  };
  obj2.children = channelId(header.Navigator, obj3);
  const tmp9 = channelId(navigation(5431).ThemeContextProvider, obj2);
  let obj = navigation(7535);
  const obj4 = {
    name: "chat",
    children() {
      return <ChannelSecondaryViewChatScreen channelId={params.channelId} guildId={params.guildId} />;
    },
  };
  const tmp8 = channelId;
  let tmp8Result = tmp9;
  if (obj5.isDuo()) {
    const obj6 = { children: tmp9 };
    tmp8Result = tmp8(tmp2(12724), obj6);
  }
  return tmp8Result;
}
