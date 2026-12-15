// discord_app/modules/collectibles/native/useCollectiblesShopHeader.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import showUserProfileActionSheetDefault from "../../user_profile/native/showUserProfileActionSheet.tsx";
import CheckmarkSmallIcon3 from "../../../design/components/Icon/native/redesign/generated/CheckmarkSmallIcon.tsx";
import AnalyticsLocationDefault from "../../app_analytics/AnalyticsLocation.tsx";
import ShopIcon from "../../../design/components/Icon/native/redesign/generated/ShopIcon.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
function CollectiblesShopHeaderTitle(currentScreen) {
  const tmp = closure_14();
  const obj = { style: tmp.headerTitleContainer, children: null };
  items = [application_id(ShopIcon.ShopIcon, { size: "md", color: "icon-strong" })];
  const obj2 = {
    variant: "heading-md/semibold",
    color: "mobile-text-heading-primary",
    maxFontSizeMultiplier: 2,
    lineClamp: 1,
    style: tmp.headerTitle,
    children: null,
  };
  if (currentScreen.currentScreen === constants.ORBS) {
    const intl2 = util.intl;
    let stringResult = intl2.string(util.t.ElYQFS);
  } else {
    const intl = util.intl;
    stringResult = intl.string(util.t.pWG4ze);
  }
  obj2.children = stringResult;
  items[1] = application_id(Text_Text.Heading, obj2);
  obj.children = items;
  return state(View, obj);
}
function CollectiblesShopHeaderRight(currentScreen) {
  currentScreen = currentScreen.currentScreen;
  let isMobileShopSearchEnabled;
  let memo;
  let callback1;
  const tmp = closure_14();
  const stackNavigation = currentScreen(isMobileShopSearchEnabled[13]).useStackNavigation();
  let obj = currentScreen(isMobileShopSearchEnabled[13]);
  items = [memo];
  const stateFromStores = currentScreen(isMobileShopSearchEnabled[14]).useStateFromStores(
    items,
    () => memo.getCurrentUser(),
    [],
  );
  let obj2 = currentScreen(isMobileShopSearchEnabled[14]);
  isMobileShopSearchEnabled = currentScreen(isMobileShopSearchEnabled[15]).useIsMobileShopSearchEnabled(
    "collectibles_shop_header",
  );
  let obj3 = currentScreen(isMobileShopSearchEnabled[15]);
  const balance = currentScreen(isMobileShopSearchEnabled[16]).useFetchVirtualCurrencyBalance().balance;
  let obj4 = currentScreen(isMobileShopSearchEnabled[16]);
  const isEligibleForQuests = currentScreen(isMobileShopSearchEnabled[17]).getIsEligibleForQuests();
  const obj5 = currentScreen(isMobileShopSearchEnabled[17]);
  const orbBalanceEntrypoint = currentScreen(isMobileShopSearchEnabled[18]).useOrbBalanceEntrypoint({
    location: "MobileCollectiblesShopHeader",
  });
  const openBalanceWidgetActionSheet = orbBalanceEntrypoint.openBalanceWidgetActionSheet;
  const items1 = [currentScreen];
  ({ isOrbchievementsEnabled, hasUnreadUpdate } = orbBalanceEntrypoint);
  memo = balance.useMemo(() => {
    const obj = { label: null, action: null, trailingIndicator: null };
    const intl = util.intl;
    obj.label = intl.string(util.t["xNiB/O"]);
    obj.action = function action() {
      const obj2 = { analyticsLocations: null, analyticsSource: null, screen: null };
      items = [stackNavigation(7758).COLLECTIBLES_SHOP_MOBILE_FEATURED_PAGE_MENU_ITEM];
      obj2.analyticsLocations = items;
      obj2.analyticsSource = stackNavigation(7758).COLLECTIBLES_SHOP_MOBILE_FEATURED_PAGE_MENU_ITEM;
      obj2.screen = constants.FEATURED_PAGE;
      const result = currentScreen(8418).openCollectiblesShopMobile(obj2);
    };
    let CheckmarkSmallIcon;
    if (currentScreen === constants.FEATURED_PAGE) {
      CheckmarkSmallIcon = CheckmarkSmallIcon3.CheckmarkSmallIcon;
    }
    obj.trailingIndicator = CheckmarkSmallIcon;
    items = [obj, ,];
    let obj2 = { label: null, action: null, trailingIndicator: null };
    const intl2 = util.intl;
    obj2.label = intl2.string(util.t.RSyoZu);
    obj2.action = function action() {
      const obj2 = { analyticsLocations: null, analyticsSource: null, screen: null };
      items = [stackNavigation(7758).COLLECTIBLES_SHOP_MOBILE_SHOP_ALL_MENU_ITEM];
      obj2.analyticsLocations = items;
      obj2.analyticsSource = stackNavigation(7758).COLLECTIBLES_SHOP_MOBILE_SHOP_ALL_MENU_ITEM;
      obj2.screen = constants.SHOP_ALL;
      const result = currentScreen(8418).openCollectiblesShopMobile(obj2);
    };
    let CheckmarkSmallIcon1;
    if (currentScreen === constants.SHOP_ALL) {
      CheckmarkSmallIcon1 = CheckmarkSmallIcon3.CheckmarkSmallIcon;
    }
    obj2.trailingIndicator = CheckmarkSmallIcon1;
    items[1] = obj2;
    const obj3 = { label: null, action: null, trailingIndicator: null };
    const intl3 = util.intl;
    obj3.label = intl3.string(util.t.fG3RIg);
    obj3.action = function action() {
      const obj2 = { analyticsLocations: null, analyticsSource: null, screen: null };
      items = [stackNavigation(7758).COLLECTIBLES_SHOP_MOBILE_ORBS_MENU_ITEM];
      obj2.analyticsLocations = items;
      obj2.analyticsSource = stackNavigation(7758).COLLECTIBLES_SHOP_MOBILE_ORBS_MENU_ITEM;
      obj2.screen = constants.ORBS;
      const result = currentScreen(8418).openCollectiblesShopMobile(obj2);
    };
    let CheckmarkSmallIcon2;
    if (currentScreen === constants.ORBS) {
      CheckmarkSmallIcon2 = CheckmarkSmallIcon3.CheckmarkSmallIcon;
    }
    obj3.trailingIndicator = CheckmarkSmallIcon2;
    items[2] = obj3;
    return items;
  }, items1);
  const items2 = [balance, currentScreen, openBalanceWidgetActionSheet];
  let id;
  const callback = balance.useCallback(() => {
    let obj = {
      balance,
      primaryButtonConfig: null,
      secondaryButtonConfig: null,
      source: null,
      analyticsPage: null,
      openCtaObject: null,
    };
    let obj2 = { buttonText: null, onButtonPress: null };
    const intl = util.intl;
    obj2.buttonText = intl.string(util.t.SymzJC);
    obj2.onButtonPress = function onButtonPress() {
      const obj = stackNavigation(isMobileShopSearchEnabled[22]);
      obj.track(callback1.ORB_BALANCE_ACTION_SHEET_ACTION, {
        type: "GO_TO_QUEST_HOME",
        source: stackNavigation(isMobileShopSearchEnabled[20]).COLLECTIBLES_SHOP,
        balance,
      });
      const obj2 = {
        type: "GO_TO_QUEST_HOME",
        source: stackNavigation(isMobileShopSearchEnabled[20]).COLLECTIBLES_SHOP,
        balance,
      };
      stackNavigation(isMobileShopSearchEnabled[23]).hideActionSheet();
      const obj3 = stackNavigation(isMobileShopSearchEnabled[23]);
      const obj4 = currentScreen(isMobileShopSearchEnabled[24]);
      obj4.openQuestHome({
        mergeExistingRoutes: true,
        filter: constants2.VIRTUAL_CURRENCY,
        fromContent: currentScreen(isMobileShopSearchEnabled[25]).QuestContent.ORBS_BALANCE_MENU,
      });
    };
    obj.primaryButtonConfig = obj2;
    let obj3 = { buttonText: null, onButtonPress: null };
    const intl2 = util.intl;
    obj3.buttonText = intl2.string(util.t["/g10LC"]);
    obj3.onButtonPress = function onButtonPress() {
      const obj = stackNavigation(isMobileShopSearchEnabled[22]);
      obj.track(callback1.ORB_BALANCE_ACTION_SHEET_ACTION, {
        type: "GO_BACK",
        source: stackNavigation(isMobileShopSearchEnabled[20]).COLLECTIBLES_SHOP,
        balance,
      });
      const obj2 = {
        type: "GO_BACK",
        source: stackNavigation(isMobileShopSearchEnabled[20]).COLLECTIBLES_SHOP,
        balance,
      };
      stackNavigation(isMobileShopSearchEnabled[23]).hideActionSheet();
    };
    obj.secondaryButtonConfig = obj3;
    obj.source = AnalyticsLocationDefault.COLLECTIBLES_SHOP;
    if (currentScreen === constants.ORBS) {
      let COLLECTIBLES_SHOP = constants3.SHOP_ORBS_TAB;
    } else {
      COLLECTIBLES_SHOP = constants3.COLLECTIBLES_SHOP;
    }
    obj.analyticsPage = COLLECTIBLES_SHOP;
    obj.openCtaObject = AnalyticsLocationDefault.ORB_WALLET_OPEN_FROM_BALANCE_PILL;
    openBalanceWidgetActionSheet(obj);
  }, items2);
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  const items3 = [currentScreen, id];
  callback1 = obj7.useCallback(() => {
    if (null != id) {
      const obj2 = { cta_name: "wishlist header button", page_type: currentScreen };
      AnalyticsUtilsDefault.track(constants2.COLLECTIBLES_SHOP_ELEMENT_CLICKED, obj2);
      ModalActionCreatorsDefault.popAll();
      const obj4 = { userId: tmp, sourceAnalyticsLocations: null, initialSection: null };
      items = [AnalyticsLocationDefault.COLLECTIBLES_SHOP];
      obj4.sourceAnalyticsLocations = items;
      obj4.initialSection = UserProfileSections.WISHLIST;
      showUserProfileActionSheetDefault(obj4);
    }
  }, items3);
  const items4 = [stackNavigation];
  const items5 = [id, isMobileShopSearchEnabled, memo, callback1];
  const callback2 = obj7.useCallback(() => {
    stackNavigation.navigate(constants4.COLLECTIBLES_SHOP_SEARCH);
  }, items4);
  const obj8 = { style: tmp.headerRightContainer, children: null };
  if (!isEligibleForQuests) {
    if (!isOrbchievementsEnabled) {
      let tmp17 = closure_12;
      const obj9 = { balance };
      let tmp18 = closure_12(tmp2(tmp3[28]).BalanceWidgetPill, obj9);
    }
    const items6 = [tmp18, ,];
    if (isMobileShopSearchEnabled) {
      const obj10 = { accessibilityLabel: null, variant: "tertiary", size: "sm", icon: null, onPress: null };
      let intl2 = tmp2(tmp3[12]).intl;
      obj10.accessibilityLabel = intl2.string(tmp2(tmp3[12]).t["5h0QOP"]);
      obj10.icon = tmp17(tmp2(tmp3[30]).MagnifyingGlassIcon, { size: "sm", color: "redesign-button-tertiary-text" });
      obj10.onPress = callback2;
      let tmp17Result = tmp17(tmp2(tmp3[29]).IconButton, obj10);
    } else {
      tmp17Result = null != stateFromStores;
      if (tmp17Result) {
        const obj11 = { accessibilityLabel: null, variant: "tertiary", size: "sm", icon: null, onPress: null };
        let intl = tmp2(tmp3[12]).intl;
        obj11.accessibilityLabel = intl.string(tmp2(tmp3[12]).t["7lZ31J"]);
        obj11.icon = tmp17(tmp2(tmp3[31]).HeartIcon, { size: "sm", color: "redesign-button-tertiary-text" });
        obj11.onPress = callback1;
        tmp17Result = tmp17(tmp2(tmp3[29]).IconButton, obj11);
      }
    }
    items6[1] = tmp17Result;
    const obj12 = { items: tmp14, align: "below", title: null, keyboardShouldPersistTaps: "handled", children: null };
    let intl3 = tmp2(tmp3[12]).intl;
    obj12.title = intl3.string(tmp2(tmp3[12]).t.nSFuC0);
    obj12.children = function children(ref) {
      const merged = Object.assign(ref, Object.assign({ ref: 0 }));
      const obj = { ref: ref.ref };
      const merged1 = Object.assign(merged);
      obj.variant = "tertiary";
      const intl = currentScreen(isMobileShopSearchEnabled[12]).intl;
      obj.accessibilityLabel = intl.string(currentScreen(isMobileShopSearchEnabled[12]).t.nSFuC0);
      obj.size = "sm";
      obj.icon = closure_1_12(currentScreen(isMobileShopSearchEnabled[33]).MenuIcon, {
        size: "sm",
        color: "redesign-button-tertiary-text",
      });
      return closure_1_12(currentScreen(isMobileShopSearchEnabled[29]).IconButton, obj);
    };
    items6[2] = tmp17(tmp2(tmp3[32]).ContextMenu, obj12, currentScreen);
    obj8.children = items6;
    return tmp15(tmp16, obj8);
  }
  tmp18 = closure_12(tmp2(tmp3[28]).BalanceWidgetPillButton, {
    balance,
    onPress: callback,
    showNotificationBadge: hasUnreadUpdate,
  });
  tmp17 = closure_12;
}
const View = fn(17).View;
const constants = fn(1073).CollectiblesMobileShopScreen;
const Constants = fn(1071);
({ AnalyticEvents: metroImportDefault, AnalyticsPages: closure_8, UserSettingsSections: closure_9 } = Constants);
const RewardFilterTypes = fn(6170).RewardFilterTypes;
const UserProfileSections = fn(8860).UserProfileSections;
const jsxProd = fn(21);
({ jsx: closure_12, jsxs: map1 } = jsxProd);
const createStyles = fn(5307);
let obj2 = {
  headerTitleContainer: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    marginTop: nativeDefault.space.PX_8,
    paddingLeft: nativeDefault.space.PX_8,
    gap: nativeDefault.space.PX_8,
  },
  headerTitle: { flexShrink: 1 },
  headerRightContainer: null,
};
let obj3 = {
  width: "100%",
  flexDirection: "row",
  alignItems: "center",
  marginTop: nativeDefault.space.PX_8,
  paddingLeft: nativeDefault.space.PX_8,
  gap: nativeDefault.space.PX_8,
};
obj2.headerRightContainer = {
  flexDirection: "row",
  justifyContent: "flex-end",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  marginTop: nativeDefault.space.PX_8,
};
let closure_14 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/collectibles/native/useCollectiblesShopHeader.tsx");

export default function useCollectiblesShopHeader() {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  const currentScreen = obj.currentScreen;
  const navigation = currentScreen(1506).useNavigation();
  items = [navigation, currentScreen];
  const layoutEffect = noop.useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle() {
        return closure_2_12(CollectiblesShopHeaderTitle, { currentScreen });
      },
      headerRight() {
        return closure_2_12(CollectiblesShopHeaderRight, { currentScreen });
      },
    });
  }, items);
}
