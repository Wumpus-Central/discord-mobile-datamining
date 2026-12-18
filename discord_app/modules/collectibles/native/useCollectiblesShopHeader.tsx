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
import CollectiblesShopSearchActionCreatorsDefault from "CollectiblesShopSearchActionCreators.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
function CollectiblesShopHeaderTitle(currentScreen) {
  const tmp = closure_15();
  const obj = { style: tmp.headerTitleContainer, children: null };
  items = [state(ShopIcon.ShopIcon, { size: "md", color: "icon-strong" })];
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
  items[1] = state(Text_Text.Heading, obj2);
  obj.children = items;
  return gesture(View, obj);
}
function CollectiblesShopHeaderRight(currentScreen) {
  currentScreen = currentScreen.currentScreen;
  const sessionId = currentScreen.sessionId;
  let isMobileShopSearchEnabled;
  let memo;
  let callback1;
  const tmp = closure_15();
  items = [memo];
  const stateFromStores = currentScreen(isMobileShopSearchEnabled[13]).useStateFromStores(
    items,
    () => memo.getCurrentUser(),
    [],
  );
  let obj = currentScreen(isMobileShopSearchEnabled[13]);
  isMobileShopSearchEnabled = currentScreen(isMobileShopSearchEnabled[14]).useIsMobileShopSearchEnabled(
    "collectibles_shop_header",
  );
  let obj2 = currentScreen(isMobileShopSearchEnabled[14]);
  const balance = currentScreen(isMobileShopSearchEnabled[15]).useFetchVirtualCurrencyBalance().balance;
  let obj3 = currentScreen(isMobileShopSearchEnabled[15]);
  const isEligibleForQuests = currentScreen(isMobileShopSearchEnabled[16]).getIsEligibleForQuests();
  let obj4 = currentScreen(isMobileShopSearchEnabled[16]);
  const orbBalanceEntrypoint = currentScreen(isMobileShopSearchEnabled[17]).useOrbBalanceEntrypoint({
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
      items = [sessionId(7789).COLLECTIBLES_SHOP_MOBILE_FEATURED_PAGE_MENU_ITEM];
      obj2.analyticsLocations = items;
      obj2.analyticsSource = sessionId(7789).COLLECTIBLES_SHOP_MOBILE_FEATURED_PAGE_MENU_ITEM;
      obj2.screen = constants.FEATURED_PAGE;
      const result = currentScreen(8449).openCollectiblesShopMobile(obj2);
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
      items = [sessionId(7789).COLLECTIBLES_SHOP_MOBILE_SHOP_ALL_MENU_ITEM];
      obj2.analyticsLocations = items;
      obj2.analyticsSource = sessionId(7789).COLLECTIBLES_SHOP_MOBILE_SHOP_ALL_MENU_ITEM;
      obj2.screen = constants.SHOP_ALL;
      const result = currentScreen(8449).openCollectiblesShopMobile(obj2);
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
      items = [sessionId(7789).COLLECTIBLES_SHOP_MOBILE_ORBS_MENU_ITEM];
      obj2.analyticsLocations = items;
      obj2.analyticsSource = sessionId(7789).COLLECTIBLES_SHOP_MOBILE_ORBS_MENU_ITEM;
      obj2.screen = constants.ORBS;
      const result = currentScreen(8449).openCollectiblesShopMobile(obj2);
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
      const obj = sessionId(isMobileShopSearchEnabled[21]);
      obj.track(constants.ORB_BALANCE_ACTION_SHEET_ACTION, {
        type: "GO_TO_QUEST_HOME",
        source: sessionId(isMobileShopSearchEnabled[19]).COLLECTIBLES_SHOP,
        balance,
      });
      const obj2 = {
        type: "GO_TO_QUEST_HOME",
        source: sessionId(isMobileShopSearchEnabled[19]).COLLECTIBLES_SHOP,
        balance,
      };
      sessionId(isMobileShopSearchEnabled[22]).hideActionSheet();
      const obj3 = sessionId(isMobileShopSearchEnabled[22]);
      const obj4 = currentScreen(isMobileShopSearchEnabled[23]);
      obj4.openQuestHome({
        mergeExistingRoutes: true,
        filter: constants2.VIRTUAL_CURRENCY,
        fromContent: currentScreen(isMobileShopSearchEnabled[24]).QuestContent.ORBS_BALANCE_MENU,
      });
    };
    obj.primaryButtonConfig = obj2;
    let obj3 = { buttonText: null, onButtonPress: null };
    const intl2 = util.intl;
    obj3.buttonText = intl2.string(util.t["/g10LC"]);
    obj3.onButtonPress = function onButtonPress() {
      const obj = sessionId(isMobileShopSearchEnabled[21]);
      obj.track(constants.ORB_BALANCE_ACTION_SHEET_ACTION, {
        type: "GO_BACK",
        source: sessionId(isMobileShopSearchEnabled[19]).COLLECTIBLES_SHOP,
        balance,
      });
      const obj2 = { type: "GO_BACK", source: sessionId(isMobileShopSearchEnabled[19]).COLLECTIBLES_SHOP, balance };
      sessionId(isMobileShopSearchEnabled[22]).hideActionSheet();
    };
    obj.secondaryButtonConfig = obj3;
    obj.source = AnalyticsLocationDefault.COLLECTIBLES_SHOP;
    if (currentScreen === constants.ORBS) {
      let COLLECTIBLES_SHOP = constants5.SHOP_ORBS_TAB;
    } else {
      COLLECTIBLES_SHOP = constants5.COLLECTIBLES_SHOP;
    }
    obj.analyticsPage = COLLECTIBLES_SHOP;
    obj.openCtaObject = AnalyticsLocationDefault.ORB_WALLET_OPEN_FROM_BALANCE_PILL;
    openBalanceWidgetActionSheet(obj);
  }, items2);
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  const items3 = [currentScreen, id];
  callback1 = obj6.useCallback(() => {
    if (null != id) {
      const obj2 = { cta_name: "wishlist header button", page_type: currentScreen };
      AnalyticsUtilsDefault.track(constants4.COLLECTIBLES_SHOP_ELEMENT_CLICKED, obj2);
      ModalActionCreatorsDefault.popAll();
      const obj4 = { userId: tmp, sourceAnalyticsLocations: null, initialSection: null };
      items = [AnalyticsLocationDefault.COLLECTIBLES_SHOP];
      obj4.sourceAnalyticsLocations = items;
      obj4.initialSection = UserProfileSections.WISHLIST;
      showUserProfileActionSheetDefault(obj4);
    }
  }, items3);
  const items4 = [currentScreen, sessionId];
  const items5 = [id, isMobileShopSearchEnabled, memo, callback1];
  const callback2 = obj6.useCallback(() => {
    AnalyticsUtilsDefault.track(constants4.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
      collectibles_shop_session_id: sessionId,
      cta_name: constants2.SEARCH_ICON,
      page_type: currentScreen,
      tile_type: constants3.SEARCH,
    });
    const obj2 = {
      collectibles_shop_session_id: sessionId,
      cta_name: constants2.SEARCH_ICON,
      page_type: currentScreen,
      tile_type: constants3.SEARCH,
    };
    CollectiblesShopSearchActionCreatorsDefault.open({ shopSessionId: sessionId });
  }, items4);
  const obj7 = { style: tmp.headerRightContainer, children: null };
  if (!isEligibleForQuests) {
    if (!isOrbchievementsEnabled) {
      let tmp16 = closure_13;
      const obj8 = { balance };
      let tmp17 = closure_13(tmp2(tmp3[28]).BalanceWidgetPill, obj8);
    }
    const items6 = [tmp17, ,];
    if (isMobileShopSearchEnabled) {
      const obj9 = { accessibilityLabel: null, variant: "tertiary", size: "sm", icon: null, onPress: null };
      let intl2 = tmp2(tmp3[12]).intl;
      obj9.accessibilityLabel = intl2.string(tmp2(tmp3[12]).t["5h0QOP"]);
      obj9.icon = tmp16(tmp2(tmp3[30]).MagnifyingGlassIcon, { size: "sm", color: "redesign-button-tertiary-text" });
      obj9.onPress = callback2;
      let tmp16Result = tmp16(tmp2(tmp3[29]).IconButton, obj9);
    } else {
      tmp16Result = null != stateFromStores;
      if (tmp16Result) {
        const obj10 = { accessibilityLabel: null, variant: "tertiary", size: "sm", icon: null, onPress: null };
        let intl = tmp2(tmp3[12]).intl;
        obj10.accessibilityLabel = intl.string(tmp2(tmp3[12]).t["7lZ31J"]);
        obj10.icon = tmp16(tmp2(tmp3[31]).HeartIcon, { size: "sm", color: "redesign-button-tertiary-text" });
        obj10.onPress = callback1;
        tmp16Result = tmp16(tmp2(tmp3[29]).IconButton, obj10);
      }
    }
    items6[1] = tmp16Result;
    const obj11 = { items: tmp13, align: "below", title: null, keyboardShouldPersistTaps: "handled", children: null };
    let intl3 = tmp2(tmp3[12]).intl;
    obj11.title = intl3.string(tmp2(tmp3[12]).t.nSFuC0);
    obj11.children = function children(ref) {
      const merged = Object.assign(ref, Object.assign({ ref: 0 }));
      const obj = { ref: ref.ref };
      const merged1 = Object.assign(merged);
      obj.variant = "tertiary";
      const intl = currentScreen(isMobileShopSearchEnabled[12]).intl;
      obj.accessibilityLabel = intl.string(currentScreen(isMobileShopSearchEnabled[12]).t.nSFuC0);
      obj.size = "sm";
      obj.icon = closure_1_13(currentScreen(isMobileShopSearchEnabled[33]).MenuIcon, {
        size: "sm",
        color: "redesign-button-tertiary-text",
      });
      return closure_1_13(currentScreen(isMobileShopSearchEnabled[29]).IconButton, obj);
    };
    items6[2] = tmp16(tmp2(tmp3[32]).ContextMenu, obj11, currentScreen);
    obj7.children = items6;
    return tmp14(tmp15, obj7);
  }
  tmp17 = closure_13(tmp2(tmp3[28]).BalanceWidgetPillButton, {
    balance,
    onPress: callback,
    showNotificationBadge: hasUnreadUpdate,
  });
  tmp16 = closure_13;
}
const View = fn(17).View;
const CollectiblesShopConstants = fn(1073);
({
  CollectiblesMobileShopScreen: closure_6,
  CollectiblesSearchBarCTAName: metroImportDefault,
  CollectiblesSearchBarTileType: closure_8,
} = CollectiblesShopConstants);
const Constants = fn(1071);
({ AnalyticEvents: closure_9, AnalyticsPages: closure_10 } = Constants);
const RewardFilterTypes = fn(6201).RewardFilterTypes;
const UserProfileSections = fn(8891).UserProfileSections;
const jsxProd = fn(21);
({ jsx: map1, jsxs: closure_14 } = jsxProd);
const createStyles = fn(5327);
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
let closure_15 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/collectibles/native/useCollectiblesShopHeader.tsx");

export default function useCollectiblesShopHeader() {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  const currentScreen = obj.currentScreen;
  const sessionId = obj.sessionId;
  let navigation;
  navigation = currentScreen(navigation[34]).useNavigation();
  items = [navigation, currentScreen, sessionId];
  const layoutEffect = noop.useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle() {
        return closure_2_13(CollectiblesShopHeaderTitle, { currentScreen });
      },
      headerRight() {
        return closure_2_13(CollectiblesShopHeaderRight, { currentScreen, sessionId });
      },
    });
  }, items);
}
