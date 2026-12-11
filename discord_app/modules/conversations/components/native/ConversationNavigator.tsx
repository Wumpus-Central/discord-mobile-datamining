// === Module 11966: ConversationNavigator ===

// Module 11966 (ConversationNavigator)
import nativeDefault from "native" /* 575 */;
import RootNavigationRef from "RootNavigationRef" /* 5414 */;
import useSelectedConversationDefault from "useSelectedConversation" /* 11879 */;
import ConversationsActionCreators from "ConversationsActionCreators" /* 11960 */;
import AppFrameContainerDefault from "AppFrameContainer" /* 11967 */;
import _slicedToArray from "module_32" /* 32 */;
import noop from "module_19" /* 19 */;
import SelectedConversationStore from "SelectedConversationStore" /* 11880 */;

const require = globalThis.__r;

require = fn;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const NativeStackNavigator = fn(10677);
const Navigator = NativeStackNavigator.createNativeStackNavigator();
const size = fn(2);
const result = size.fileFinishedImporting("modules/conversations/components/native/ConversationNavigator.tsx");

export default function ConversationNavigator(route) {
  ({ channelId, guildId } = route.route.params);
  _require = undefined;
  const accessibilityNativeStackOptions = require("Navigator").useAccessibilityNativeStackOptions();
  _require = useSelectedConversationDefault(channelId);
  const first = _slicedToArray(noop.useState(() => {
    let tmp = null;
    if (null != SelectedConversationStore.consumeFocusRequest()) {
      tmp = null;
      if (null != closure_0) {
        const obj = { conversationId: null, title: null };
        ({ id: obj.conversationId, title: obj.title } = closure_0);
        tmp = obj;
      }
    }
    return tmp;
  }), 1)[0];
  const obj2 = { id: "conversation-navigator", screenOptions: accessibilityNativeStackOptions, initialRouteName: null, children: null };
  let obj = require("Navigator");
  if (null != first) {
    let LIST = tmp(11969).ConversationNavigatorScreens.FOCUS;
  } else {
    LIST = tmp(11969).ConversationNavigatorScreens.LIST;
  }
  obj2.initialRouteName = LIST;
  const tmp6 = AppFrameContainerDefault;
  items = [
    closure_6(Navigator.Screen, {
      initialParams: { channelId, guildId },
      name: require("ConversationNavigatorUtils").ConversationNavigatorScreens.LIST,
      options(arg0) {
        ({ route, navigation } = arg0);
        const obj = closure_0(11970);
        return obj.conversationNavigatorListHeaderOptions(route, navigation, { backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND });
      },
      getComponent() {
        return closure_0(11976).default;
      }
    }),

  ];
  const obj4 = { name: require("ConversationNavigatorUtils").ConversationNavigatorScreens.FOCUS, initialParams: null, options: null, getComponent: null };
  let tmp9;
  if (null != first) {
    const obj5 = { channelId, guildId };
    const merged = Object.assign(first);
    tmp9 = obj5;
  }
  const obj6 = { children: null };
  obj4.initialParams = tmp9;
  obj4.options = function options(arg0) {
    ({ route, navigation } = arg0);
    const obj = closure_0(11970);
    return obj.conversationNavigatorFocusHeaderOptions(route, navigation, { backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND });
  };
  obj4.getComponent = function getComponent() {
    return closure_0(11982).default;
  };
  items[1] = closure_6(Navigator.Screen, obj4);
  obj2.children = items;
  obj6.children = closure_7(Navigator.Navigator, obj2);
  return closure_6(tmp6, obj6);
};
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