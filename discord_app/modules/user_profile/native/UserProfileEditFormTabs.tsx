// discord_app/modules/user_profile/native/UserProfileEditFormTabs.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import UserProfileGameWidgetTypes from "../UserProfileGameWidgetTypes.tsx";
import UserProfileSharedStylesDefault from "UserProfileSharedStyles.tsx";
import UserProfileWidgetsBoardDefault from "UserProfileWidgetsBoard.tsx";
import UserProfileWidgetsEmptyStateDefault from "UserProfileWidgetsEmptyState.tsx";
import UserProfileWidgetEditingHeaderDefault from "UserProfileWidgetEditingHeader.tsx";
import UserProfileClipsWidgetNotice from "UserProfileClipsWidgetNotice.tsx";
import UserProfileStickyTabsDefault from "UserProfileStickyTabs.tsx";
import UserProfileEditFormMainPageContextDefault from "UserProfileEditFormMainPageContext.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ProfileCustomizationNavigationStore from "../../profile_customization/ProfileCustomizationNavigationStore.tsx";

const require = globalThis.__r;
const UserProfileClipsWidgetNoticeDefault = UserProfileClipsWidgetNotice;

require = fn;
function MainPage() {
  const tmp = closure_11();
  return React5(View, {
    style: closure_11().page,
    children: noop.useContext(UserProfileEditFormMainPageContextDefault),
  });
}
const View = fn(17).View;
const UserProfileSections = fn(8738).UserProfileSections;
const PROFILE_SIDE_PADDING = fn(7679).PROFILE_SIDE_PADDING;
const jsxProd = fn(21);
({ jsx: closure_8, Fragment: closure_9, jsxs: closure_10 } = jsxProd);
const createStyles = fn(5204);
let obj = {
  tabbedContainer: { marginHorizontal: -PROFILE_SIDE_PADDING },
  page: {
    paddingHorizontal: PROFILE_SIDE_PADDING,
    paddingTop: nativeDefault.space.PX_24,
    gap: nativeDefault.space.PX_16,
  },
};
let closure_11 = createStyles.createStyles(obj);
let closure_13 = {
  code: "(function UserProfileEditFormTabsTsx1(){let[visiblePageRange,BOARD_TAB_INDEX]=this.__closure;return visiblePageRange.get()[1]>=BOARD_TAB_INDEX;})",
};
let closure_14 = {
  code: "(function UserProfileEditFormTabsTsx2(isOnScreen){let[isBoardTabOnScreen]=this.__closure;return isBoardTabOnScreen.set(isOnScreen);})",
};
let obj3 = {
  paddingHorizontal: PROFILE_SIDE_PADDING,
  paddingTop: nativeDefault.space.PX_24,
  gap: nativeDefault.space.PX_16,
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileEditFormTabs.tsx");

export default noop.memo(function UserProfileEditFormTabs(userId) {
  userId = userId.userId;
  _require = userId;
  const containerBackground = userId.containerBackground;
  importDefault = containerBackground;
  let first;
  let arr;
  closure_6 = undefined;
  ({
    initialTab,
    hasCustomProfileTheme,
    scrollPosition,
    scrollViewRef,
    isBoardTabOnScreen,
    stickyTranslateY,
    onStickyTabsLayout,
  } = userId);
  const tmp = closure_11();
  dependencyMap = tmp;
  const tmp4 = UserProfileSharedStylesDefault();
  _slicedToArray = tmp4;
  let num = 0;
  if (initialTab === UserProfileSections.WIDGETS) {
    num = 1;
  }
  const tmp5 = _slicedToArray(first.useState(num), 2);
  first = tmp5[0];
  arr = tmp2(14915)(userId);
  closure_6 = tmp7;
  items = [arr];
  const memo = first.useMemo(() => arr.filter(UserProfileGameWidgetTypes.isGameWidget), items);
  const fetchSuggestedGames = require("SuggestedGameHooks").useFetchSuggestedGames(true, memo);
  let items1 = [first];
  const layoutEffect = first.useLayoutEffect(() => {
    if (1 === first) {
      let MAIN = UserProfileSections.WIDGETS;
    } else {
      MAIN = UserProfileSections.MAIN;
    }
    ProfileCustomizationNavigationStore.setState({ editingTab: MAIN });
  }, items1);
  let obj = first;
  let obj2 = require("SuggestedGameHooks");
  let items2 = [num, num];
  const sharedValue = require("../../../../_runtime/metro/01659__.js").useSharedValue(items2);
  let obj3 = require("../../../../_runtime/metro/01659__.js");
  const items3 = [closure_13, sharedValue, 1];
  _require = undefined;
  importDefault = undefined;
  [tmp12, tmp13, tmp14] = items3;
  class UserProfileEditFormTabsTsx1 {
    constructor() {
      return closure_0.get()[1] >= closure_1;
    }
  }
  const items4 = [tmp13, tmp14];
  UserProfileEditFormTabsTsx1.__closure = items4;
  UserProfileEditFormTabsTsx1.__workletHash = 12922555476013;
  UserProfileEditFormTabsTsx1.__initData = tmp12;
  const items5 = [closure_14, isBoardTabOnScreen];
  _require = undefined;
  [tmp15, tmp16] = items5;
  class UserProfileEditFormTabsTsx2 {
    constructor(arg0) {
      return closure_0.set(userId);
    }
  }
  const items6 = [tmp16];
  UserProfileEditFormTabsTsx2.__closure = items6;
  UserProfileEditFormTabsTsx2.__workletHash = 6535287831650;
  UserProfileEditFormTabsTsx2.__initData = tmp15;
  const animatedReaction = require("../../../../_runtime/metro/01659__.js").useAnimatedReaction(
    UserProfileEditFormTabsTsx1,
    UserProfileEditFormTabsTsx2,
  );
  const items7 = [userId, first, arr.length > 0, containerBackground, tmp.page, tmp4.card];
  const memo1 = obj.useMemo(() => {
    const obj = { id: UserProfileSections.MAIN, label: null, page: null };
    const intl = util.intl;
    obj.label = intl.string(util.t.LXw470);
    obj.page = React5(MainPage, {});
    items = [obj];
    const obj2 = { id: UserProfileSections.WIDGETS, label: null, page: null };
    const intl2 = util.intl;
    obj2.label = intl2.string(util.t.laViwx);
    const obj3 = { style: page.page, children: null };
    if (closure_6) {
      const obj4 = { children: null };
      const items1 = [React5(UserProfileWidgetEditingHeaderDefault, {}), ,];
      const obj5 = { userId, variant: UserProfileClipsWidgetNotice.ClipsWidgetNoticeVariant.EDIT };
      items1[1] = React5(UserProfileClipsWidgetNoticeDefault, obj5);
      const obj6 = { userId, isVisible: 1 === first, isEditing: true, cardStyle: null };
      const items2 = [card.card];
      const obj7 = { backgroundColor };
      items2[1] = obj7;
      obj6.cardStyle = items2;
      items1[2] = React5(UserProfileWidgetsBoardDefault, obj6);
      obj4.children = items1;
      let tmp3Result = refs(React6, obj4);
    } else {
      tmp3Result = React5(UserProfileWidgetsEmptyStateDefault, {});
    }
    obj3.children = tmp3Result;
    obj2.page = React5(View, obj3);
    items[1] = obj2;
    return items;
  }, items7);
  return closure_8(UserProfileStickyTabsDefault, {
    style: tmp.tabbedContainer,
    items: memo1,
    initialIndex: num,
    onPageChange: tmp5[1],
    hasCustomProfileTheme,
    scrollPosition,
    scrollViewRef,
    stickyTranslateY,
    onStickyTabsLayout,
    visiblePageRange: sharedValue,
  });
});
