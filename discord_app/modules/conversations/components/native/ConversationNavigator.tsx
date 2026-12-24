// discord_app/modules/conversations/components/native/ConversationNavigator.tsx
import Link from "../../../../../_runtime/01510_Link.js";
import RootNavigationRef from "../../../main_tabs_v2/RootNavigationRef.native.tsx";
import ConversationsActionCreators from "../../ConversationsActionCreators.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ChannelConversationsStore from "../../ChannelConversationsStore.tsx";
import SelectedConversationStore from "../../SelectedConversationStore.tsx";

require = fn;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const NativeStackNavigator = fn(10892);
const Navigator = NativeStackNavigator.createNativeStackNavigator();
const size = fn(2);
const result = size.fileFinishedImporting("modules/conversations/components/native/ConversationNavigator.tsx");

export default function ConversationNavigator(route) {
  route = route.route;
  const navigation = route.navigation;
  let ref;
  let stateFromStores1;
  const params = route.params;
  const channelId = params.channelId;
  const guildId = params.guildId;
  const accessibilityNativeStackOptions = route(channelId[6]).useAccessibilityNativeStackOptions();
  _slicedToArray = navigation(channelId[7])(channelId);
  let obj = route(channelId[6]);
  items = [ref];
  const stateFromStores = route(channelId[8]).useStateFromStores(items, () => ref.getCacheVersion());
  ref = stateFromStores.useRef(stateFromStores);
  const obj2 = route(channelId[8]);
  const items1 = [stateFromStores1];
  const items2 = [channelId];
  stateFromStores1 = route(channelId[8]).useStateFromStores(
    items1,
    () => SelectedConversationStore.getSelectedConversationId(channelId),
    items2,
  );
  const ref2 = stateFromStores.useRef(stateFromStores1);
  const items3 = [stateFromStores, stateFromStores1, navigation, route.key];
  const effect = stateFromStores.useEffect(() => {
    let tmp3 = stateFromStores !== ref.current;
    if (!tmp3) {
      let tmp6 = null != ref2.current;
      if (tmp6) {
        tmp6 = null == stateFromStores1;
      }
      tmp3 = tmp6;
    }
    if (tmp3) {
      const obj = {};
      const CommonActions = Link.CommonActions;
      const merged = Object.assign(CommonActions.goBack());
      obj.source = route.key;
      navigation.dispatch(obj);
    }
    ref.current = stateFromStores;
    ref2.current = stateFromStores1;
  }, items3);
  const first = _slicedToArray(
    stateFromStores.useState(() => {
      let tmp = null;
      if (null != SelectedConversationStore.consumeFocusRequest()) {
        tmp = null;
        if (null != closure_3) {
          const obj = { conversationId: null, title: null };
          ({ id: obj.conversationId, title: obj.title } = closure_3);
          tmp = obj;
        }
      }
      return tmp;
    }),
    1,
  )[0];
  const obj4 = {
    id: "conversation-navigator",
    screenOptions: accessibilityNativeStackOptions,
    initialRouteName: null,
    children: null,
  };
  const obj3 = route(channelId[8]);
  if (null != first) {
    let LIST = tmp(tmp2[11]).ConversationNavigatorScreens.FOCUS;
  } else {
    LIST = tmp(tmp2[11]).ConversationNavigatorScreens.LIST;
  }
  obj4.initialRouteName = LIST;
  const tmp9 = navigation(channelId[10]);
  const items4 = [
    ref2(Navigator.Screen, {
      initialParams: { channelId, guildId },
      name: route(channelId[11]).ConversationNavigatorScreens.LIST,
      options(arg0) {
        ({ route, navigation } = arg0);
        const obj = route(channelId[12]);
        return obj.conversationNavigatorListHeaderOptions(route, navigation, {
          backgroundColor: navigation(channelId[13]).colors.MOBILE_ACTIONSHEET_BACKGROUND,
        });
      },
      getComponent() {
        return route(channelId[14]).default;
      },
    }),
  ];
  const obj6 = {
    name: route(channelId[11]).ConversationNavigatorScreens.FOCUS,
    initialParams: null,
    options: null,
    getComponent: null,
  };
  let tmp12;
  if (null != first) {
    const obj7 = { channelId, guildId };
    let merged = Object.assign(first);
    tmp12 = obj7;
  }
  const obj8 = { children: null };
  obj6.initialParams = tmp12;
  obj6.options = function options(arg0) {
    ({ route, navigation } = arg0);
    const obj = route(channelId[12]);
    return obj.conversationNavigatorFocusHeaderOptions(route, navigation, {
      backgroundColor: navigation(channelId[13]).colors.MOBILE_ACTIONSHEET_BACKGROUND,
    });
  };
  obj6.getComponent = function getComponent() {
    return route(channelId[15]).default;
  };
  items4[1] = ref2(Navigator.Screen, obj6);
  obj4.children = items4;
  obj8.children = closure_8(Navigator.Navigator, obj4);
  return ref2(tmp9, obj8);
}
export function openConversationNavigator(focusSelectedConversation) {
  let flag = focusSelectedConversation.focusSelectedConversation;
  ({ channelId, guildId } = focusSelectedConversation);
  if (flag === undefined) {
    flag = false;
  }
  const rootNavigationRef = RootNavigationRef.getRootNavigationRef();
  if (tmp3) {
    if (flag) {
      const conversationFocus = ConversationsActionCreators.requestConversationFocus();
      const tmpResult = ConversationsActionCreators;
    }
    const obj2 = { channelId, guildId };
    rootNavigationRef.navigate("conversations", obj2);
  }
  tmp3 = null != rootNavigationRef && rootNavigationRef.isReady();
}
