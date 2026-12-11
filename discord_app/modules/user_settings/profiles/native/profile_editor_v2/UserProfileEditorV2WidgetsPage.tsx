// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2WidgetsPage.tsx
import initialize from "../../../../../../discord_common/js/packages/flux/index.tsx";
import UserProfileGameWidgetTypes from "../../../../user_profile/UserProfileGameWidgetTypes.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../../stores/UserStore.tsx";

require = fn;
function WidgetsBoard(userId) {
  userId = userId.userId;
  let arr;
  let containerBackground;
  let ref;
  let onFocus;
  const tmp3 = arr(containerBackground[4])();
  _require = tmp3;
  const route = require("UserProfileEditorV2RouteContext").useUserProfileEditorV2Route().route;
  let tmp5 = "content" === route.section;
  if (tmp5) {
    tmp5 = route.tab === UserProfileSections.WIDGETS;
  }
  arr = tmp(tmp2[6])(userId);
  items = [arr];
  const memo = ref.useMemo(() => arr.filter(UserProfileGameWidgetTypes.isGameWidget), items);
  const obj = require("UserProfileEditorV2RouteContext");
  const fetchSuggestedGames = require("SuggestedGameHooks").useFetchSuggestedGames(true, memo);
  const tmp4Result = require("SuggestedGameHooks");
  const themeContext = require("native").useThemeContext();
  ({ theme, primaryColor, secondaryColor } = themeContext);
  const tmp4Result3 = require("native");
  containerBackground = require("useUserProfileColors").useUserProfileColors({
    theme,
    primaryColor,
    secondaryColor,
  }).containerBackground;
  const items1 = [tmp3.card, containerBackground];
  const memo1 = ref.useMemo(() => {
    items = [card.card, { backgroundColor: containerBackground }];
    return items;
  }, items1);
  ref = ref.useRef(null);
  const obj2 = {
    insets: arr(containerBackground[11])({ includeKeyboardHeight: true }).insets,
    inputs: null,
    scrollViewRef: null,
  };
  const obj3 = { ref, offset: null };
  const obj4 = { type: "toValue", value: null };
  const tmp4Result4 = require("useUserProfileColors");
  obj4.value = arr(containerBackground[13]).space.PX_80;
  obj3.offset = obj4;
  const items2 = [obj3];
  obj2.inputs = items2;
  obj2.scrollViewRef = userId.scrollViewRef;
  onFocus = arr(containerBackground[12])(obj2).onFocus;
  [][0] = onFocus;
  if (0 === arr.length) {
    let tmp15 = closure_6(tmp(tmp2[14]), {});
  } else {
    const obj5 = { value: tmp13, children: null };
    const items3 = [closure_6(tmp(tmp2[16]), {}), ,];
    const obj6 = { userId, variant: tmp4(tmp2[17]).ClipsWidgetNoticeVariant.EDIT };
    items3[1] = closure_6(tmp(tmp2[17]), obj6);
    const obj7 = { userId, isVisible: tmp5, isEditing: true, cardStyle: memo1 };
    items3[2] = closure_6(tmp(tmp2[18]), obj7);
    obj5.children = items3;
    tmp15 = closure_7(tmp(tmp2[15]).Provider, obj5);
    const tmpResult2 = tmp(tmp2[17]);
  }
  return tmp15;
}
const UserProfileSections = fn(8774).UserProfileSections;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2WidgetsPage.tsx",
);

export default function UserProfileEditorV2WidgetsPage(scrollViewRef) {
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  let tmp2 = null;
  if (null != stateFromStores) {
    const obj2 = { userId: stateFromStores, scrollViewRef: scrollViewRef.scrollViewRef };
    tmp2 = timestampProducer(WidgetsBoard, obj2);
  }
  return tmp2;
}
