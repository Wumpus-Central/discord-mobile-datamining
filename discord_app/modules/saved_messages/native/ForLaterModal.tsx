// discord_app/modules/saved_messages/native/ForLaterModal.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import useSafeAreaInsetsDefault from "../../safe_area/useSafeAreaInsets.native.tsx";
import native from "../../../../discord_common/js/packages/design/native.tsx";
import useColorThemeBackgroundDefault from "../../client_themes/native/useColorThemeBackground.tsx";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import HeaderShared from "../../main_tabs_v2/native/shared_components/HeaderShared.tsx";
import ThemedGradientDefault from "../../client_themes/native/ThemedGradient.tsx";
import ForLaterScreenDefault from "ForLaterScreen.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function ForLaterModalContent(type) {
  type = type.type;
  _require = undefined;
  const tmp = closure_6();
  const intl = require("util").intl;
  if (type === require("SavedMessagesTypes").SavedMessageSortTypes.REMINDER) {
    let aUXxzT = tmp4(1113).t.aUXxzT;
  } else {
    aUXxzT = tmp4(1113).t["2pAkDA"];
  }
  const stringResult = intl.string(aUXxzT);
  _require = stringResult;
  const obj = { style: tmp.modal, children: null };
  const obj3 = {
    title: stringResult,
    headerTitle() {
      return React4(HeaderShared.GenericHeaderTitle, { title });
    },
    headerTitleAlign: "center",
    headerStatusBarHeight: null,
    headerLeft: null,
    headerLeftContainerStyle: null,
    headerRightContainerStyle: null,
    headerStyle: null,
    headerShadowVisible: false,
  };
  let num = 0;
  if (!tmp4Result.isIOS()) {
    num = useSafeAreaInsetsDefault().top;
  }
  obj3.headerStatusBarHeight = num + nativeDefault.space.PX_8;
  tmp4Result = require("PlatformUtils");
  obj3.headerLeft = require("NavigatorHeader").getHeaderCloseButton(ModalActionCreatorsDefault.pop);
  ({
    headerLeftContainer: obj2.headerLeftContainerStyle,
    headerRightContainer: obj2.headerRightContainerStyle,
    header: obj2.headerStyle,
  } = tmp);
  items = [closure_4(require("../../../../_runtime/metro/06886__.js").Header, obj3)];
  const obj4 = { type, onClose: null };
  const tmp4Result2 = require("NavigatorHeader");
  obj4.onClose = ModalActionCreatorsDefault.pop;
  items[1] = closure_4(ForLaterScreenDefault, obj4, type);
  obj.children = items;
  return closure_5(View, obj);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5238);
let obj2 = {
  container: { flex: 1 },
  modal: { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, height: "100%" },
  header: { backgroundColor: "transparent" },
  headerLeftContainer: null,
  headerRightContainer: null,
};
let obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, height: "100%" };
obj2.headerLeftContainer = { paddingLeft: nativeDefault.space.PX_16 };
let obj4 = { paddingLeft: nativeDefault.space.PX_16 };
obj2.headerRightContainer = { paddingRight: nativeDefault.space.PX_16 };
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/saved_messages/native/ForLaterModal.tsx");

export default function ForLaterModal(arg0) {
  const obj = { style: closure_6().container, children: null };
  const tmp = closure_6();
  items = [React4(ThemedGradientDefault, { absolute: true })];
  const obj2 = { gradient: useColorThemeBackgroundDefault(), children: null };
  const merged = Object.assign(arg0);
  obj2.children = React4(ForLaterModalContent, {});
  items[1] = React4(native.ThemeContextProvider, obj2);
  obj.children = items;
  return hasOwnProperty(View, obj);
}
