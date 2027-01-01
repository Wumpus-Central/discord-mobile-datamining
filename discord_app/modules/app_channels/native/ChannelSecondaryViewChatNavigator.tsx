// discord_app/modules/app_channels/native/ChannelSecondaryViewChatNavigator.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import PlatformUtils from "../../../utils/PlatformUtils.tsx";
import useSafeAreaInsetsDefault from "../../safe_area/useSafeAreaInsets.native.tsx";
import DeviceUtils from "../../../utils/native/DeviceUtils.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import ActionSheetHeaderBar from "../../../design/components/Sheet/native/ActionSheetHeaderBar.native.tsx";
import IconButton from "../../../design/components/Button/native/IconButton.native.tsx";
import ChevronSmallDownIcon from "../../../design/components/Icon/native/redesign/generated/ChevronSmallDownIcon.tsx";
import ChannelContainer from "../../../components_native/ChannelContainer.tsx";
import ChatViewDefault from "../../chat/native/ChatView.tsx";
import PortalKeyboardRenderer from "../../keyboard/native/PortalKeyboardRenderer.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function SimpleSecondaryChatHeader(onClose) {
  const tmp = closure_8();
  let isAndroidResult = PlatformUtils.isAndroid();
  if (!isAndroidResult) {
    isAndroidResult = DeviceUtils.isIpadOS();
    const tmp3Result = DeviceUtils;
  }
  items = [tmp.headerContainer];
  let tmp7;
  if (isAndroidResult) {
    const obj2 = { paddingTop: useSafeAreaInsetsDefault().top };
    tmp7 = obj2;
  }
  const obj3 = { style: items, children: null };
  items[1] = tmp7;
  let tmp8 = null;
  if (!isAndroidResult) {
    const obj4 = {
      style: tmp.grabberOverlay,
      pointerEvents: "none",
      accessible: false,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      children: hasOwnProperty(ActionSheetHeaderBar.ActionSheetHeaderBar, {}),
    };
    tmp8 = hasOwnProperty(View, obj4);
  }
  const items1 = [tmp8];
  const obj5 = { style: tmp.header, children: null };
  const obj6 = {
    variant: "body-md/semibold",
    color: "text-default",
    accessibilityRole: "header",
    style: tmp.title,
    children: null,
  };
  const intl = util.intl;
  obj6.children = intl.string(util.t["/VQax8"]);
  const items2 = [hasOwnProperty(Text_Text.Text, obj6)];
  const obj7 = {
    variant: "icon-only",
    icon: hasOwnProperty(ChevronSmallDownIcon.ChevronSmallDownIcon, {}),
    onPress: onClose.onClose,
    accessibilityLabel: null,
  };
  const intl2 = util.intl;
  obj7.accessibilityLabel = intl2.string(util.t.cpT0Cq);
  items2[1] = hasOwnProperty(IconButton.IconButton, obj7);
  obj5.children = items2;
  items1[1] = timestampProducer(View, obj5);
  obj3.children = items1;
  return timestampProducer(View, obj3);
}
function ChannelSecondaryViewChatScreen(arg0) {
  ({ channelId, guildId } = arg0);
  const obj = { guildId, channelId, children: null };
  items = [
    hasOwnProperty(ChatViewDefault, {
      guildId,
      channelId,
      chatInputRef: noop.useRef(null),
      HACK_fixModalInteraction: true,
      screenIndex: "channel-secondary-view-chat",
    }),
  ];
  const ref = noop.useRef(null);
  items[1] = PlatformUtils.isIOS() && hasOwnProperty(PortalKeyboardRenderer.PortalKeyboardRenderer, { portal: false });
  obj.children = items;
  return timestampProducer(ChannelContainer.ChannelContainer, obj);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const NativeStackNavigator = fn(10893);
let closure_7 = NativeStackNavigator.createNativeStackNavigator();
const createStyles = fn(5398);
let obj3 = {
  headerContainer: {
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
    borderBottomWidth: 1,
    borderBottomColor: nativeDefault.colors.BORDER_MUTED,
  },
  grabberOverlay: { position: "absolute", top: 0, left: 0, right: 0 },
  header: null,
  title: null,
};
let obj4 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  borderBottomWidth: 1,
  borderBottomColor: nativeDefault.colors.BORDER_MUTED,
};
obj3.header = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_4,
  minHeight: nativeDefault.space.PX_48 + nativeDefault.space.PX_8,
  paddingStart: nativeDefault.space.PX_20,
  paddingEnd: nativeDefault.space.PX_8,
};
obj3.title = { flex: 1 };
let closure_8 = createStyles.createStyles(obj3);
const size = fn(2);
const result = size.fileFinishedImporting("modules/app_channels/native/ChannelSecondaryViewChatNavigator.tsx");

export default function ChannelSecondaryViewChatNavigator(navigation) {
  navigation = navigation.navigation;
  const params = navigation.route.params;
  let accessibilityNativeStackOptions;
  let callback;
  const tmp = params;
  const tmp2 = accessibilityNativeStackOptions;
  const tmp3 = params(accessibilityNativeStackOptions[17])();
  accessibilityNativeStackOptions = navigation(
    accessibilityNativeStackOptions[18],
  ).useAccessibilityNativeStackOptions();
  items = [navigation];
  callback = callback.useCallback(() => navigation.goBack(), items);
  const items1 = [callback, accessibilityNativeStackOptions];
  const memo = callback.useMemo(() => {
    const merged = Object.assign(accessibilityNativeStackOptions);
    return {
      header() {
        return closure_2_5(SimpleSecondaryChatHeader, { onClose });
      },
    };
  }, items1);
  const obj2 = { gradient: tmp3, children: null };
  const obj3 = {
    screenOptions: memo,
    children: closure_5(closure_7.Screen, {
      name: "chat",
      children() {
        return hasOwnProperty(ChannelSecondaryViewChatScreen, { channelId: params.channelId, guildId: params.guildId });
      },
    }),
  };
  obj2.children = closure_5(closure_7.Navigator, obj3);
  const tmp8 = closure_5(navigation(accessibilityNativeStackOptions[19]).ThemeContextProvider, obj2);
  const obj = navigation(accessibilityNativeStackOptions[18]);
  const obj4 = {
    name: "chat",
    children() {
      return hasOwnProperty(ChannelSecondaryViewChatScreen, { channelId: params.channelId, guildId: params.guildId });
    },
  };
  let tmp7Result = tmp8;
  if (obj5.isDuo()) {
    const obj6 = { children: tmp8 };
    tmp7Result = closure_5(tmp(tmp2[20]), obj6);
  }
  return tmp7Result;
}
