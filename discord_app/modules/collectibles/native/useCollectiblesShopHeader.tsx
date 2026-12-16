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
  const tmp = closure_13();
  const obj = { style: tmp.headerTitleContainer, children: null };
  items = [closure_1_11(ShopIcon.ShopIcon, { size: "md", color: "icon-strong" })];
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
  items[1] = closure_1_11(Text_Text.Heading, obj2);
  obj.children = items;
  return application_id(View, obj);
}
function CollectiblesShopHeaderRight(currentScreen) {
  currentScreen = currentScreen.currentScreen;
  let balance;
  let id;
  let callback1;
  const tmp = closure_13();
  items = [id];
  const stateFromStores = currentScreen(balance[13]).useStateFromStores(items, () => id.getCurrentUser(), []);
  let obj = currentScreen(balance[13]);
  const isMobileShopSearchEnabled = currentScreen(balance[14]).useIsMobileShopSearchEnabled("collectibles_shop_header");
  let obj2 = currentScreen(balance[14]);
  balance = currentScreen(balance[15]).useFetchVirtualCurrencyBalance().balance;
  let obj3 = currentScreen(balance[15]);
  const isEligibleForQuests = currentScreen(balance[16]).getIsEligibleForQuests();
  let obj4 = currentScreen(balance[16]);
  const orbBalanceEntrypoint = currentScreen(balance[17]).useOrbBalanceEntrypoint({
    location: "MobileCollectiblesShopHeader",
  });
  const openBalanceWidgetActionSheet = orbBalanceEntrypoint.openBalanceWidgetActionSheet;
  const items1 = [currentScreen];
  ({ isOrbchievementsEnabled, hasUnreadUpdate } = orbBalanceEntrypoint);
  const memo = openBalanceWidgetActionSheet.useMemo(() => {
    const obj = { label: null, action: null, trailingIndicator: null };
    const intl = util.intl;
    obj.label = intl.string(util.t["xNiB/O"]);
    obj.action = function action() {
      const obj2 = { analyticsLocations: null, analyticsSource: null, screen: null };
      items = [isMobileShopSearchEnabled(7764).COLLECTIBLES_SHOP_MOBILE_FEATURED_PAGE_MENU_ITEM];
      obj2.analyticsLocations = items;
      obj2.analyticsSource = isMobileShopSearchEnabled(7764).COLLECTIBLES_SHOP_MOBILE_FEATURED_PAGE_MENU_ITEM;
      obj2.screen = constants.FEATURED_PAGE;
      const result = currentScreen(8424).openCollectiblesShopMobile(obj2);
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
      items = [isMobileShopSearchEnabled(7764).COLLECTIBLES_SHOP_MOBILE_SHOP_ALL_MENU_ITEM];
      obj2.analyticsLocations = items;
      obj2.analyticsSource = isMobileShopSearchEnabled(7764).COLLECTIBLES_SHOP_MOBILE_SHOP_ALL_MENU_ITEM;
      obj2.screen = constants.SHOP_ALL;
      const result = currentScreen(8424).openCollectiblesShopMobile(obj2);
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
      items = [isMobileShopSearchEnabled(7764).COLLECTIBLES_SHOP_MOBILE_ORBS_MENU_ITEM];
      obj2.analyticsLocations = items;
      obj2.analyticsSource = isMobileShopSearchEnabled(7764).COLLECTIBLES_SHOP_MOBILE_ORBS_MENU_ITEM;
      obj2.screen = constants.ORBS;
      const result = currentScreen(8424).openCollectiblesShopMobile(obj2);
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
  id = undefined;
  const callback = openBalanceWidgetActionSheet.useCallback(() => {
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
      const obj = isMobileShopSearchEnabled(balance[21]);
      obj.track(constants2.ORB_BALANCE_ACTION_SHEET_ACTION, {
        type: "GO_TO_QUEST_HOME",
        source: isMobileShopSearchEnabled(balance[19]).COLLECTIBLES_SHOP,
        balance,
      });
      const obj2 = {
        type: "GO_TO_QUEST_HOME",
        source: isMobileShopSearchEnabled(balance[19]).COLLECTIBLES_SHOP,
        balance,
      };
      isMobileShopSearchEnabled(balance[22]).hideActionSheet();
      const obj3 = isMobileShopSearchEnabled(balance[22]);
      const obj4 = currentScreen(balance[23]);
      obj4.openQuestHome({
        mergeExistingRoutes: true,
        filter: constants3.VIRTUAL_CURRENCY,
        fromContent: currentScreen(balance[24]).QuestContent.ORBS_BALANCE_MENU,
      });
    };
    obj.primaryButtonConfig = obj2;
    let obj3 = { buttonText: null, onButtonPress: null };
    const intl2 = util.intl;
    obj3.buttonText = intl2.string(util.t["/g10LC"]);
    obj3.onButtonPress = function onButtonPress() {
      const obj = isMobileShopSearchEnabled(balance[21]);
      obj.track(constants2.ORB_BALANCE_ACTION_SHEET_ACTION, {
        type: "GO_BACK",
        source: isMobileShopSearchEnabled(balance[19]).COLLECTIBLES_SHOP,
        balance,
      });
      const obj2 = { type: "GO_BACK", source: isMobileShopSearchEnabled(balance[19]).COLLECTIBLES_SHOP, balance };
      isMobileShopSearchEnabled(balance[22]).hideActionSheet();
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
  callback1 = obj6.useCallback(() => {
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
  const items4 = [id, isMobileShopSearchEnabled, memo, callback1];
  const callback2 = obj6.useCallback(() => {
    isMobileShopSearchEnabled(balance[27]).open();
  }, []);
  const obj7 = { style: tmp.headerRightContainer, children: null };
  if (!isEligibleForQuests) {
    if (!isOrbchievementsEnabled) {
      let tmp16 = closure_11;
      const obj8 = { balance };
      let tmp17 = closure_11(tmp2(tmp3[28]).BalanceWidgetPill, obj8);
    }
    const items5 = [tmp17, ,];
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
    items5[1] = tmp16Result;
    const obj11 = { items: tmp13, align: "below", title: null, keyboardShouldPersistTaps: "handled", children: null };
    let intl3 = tmp2(tmp3[12]).intl;
    obj11.title = intl3.string(tmp2(tmp3[12]).t.nSFuC0);
    obj11.children = function children(ref) {
      const merged = Object.assign(ref, Object.assign({ ref: 0 }));
      const obj = { ref: ref.ref };
      const merged1 = Object.assign(merged);
      obj.variant = "tertiary";
      const intl = currentScreen(balance[12]).intl;
      obj.accessibilityLabel = intl.string(currentScreen(balance[12]).t.nSFuC0);
      obj.size = "sm";
      obj.icon = closure_1_11(currentScreen(balance[33]).MenuIcon, {
        size: "sm",
        color: "redesign-button-tertiary-text",
      });
      return closure_1_11(currentScreen(balance[29]).IconButton, obj);
    };
    items5[2] = tmp16(tmp2(tmp3[32]).ContextMenu, obj11, currentScreen);
    obj7.children = items5;
    return tmp14(tmp15, obj7);
  }
  tmp17 = closure_11(tmp2(tmp3[28]).BalanceWidgetPillButton, {
    balance,
    onPress: callback,
    showNotificationBadge: hasUnreadUpdate,
  });
  tmp16 = closure_11;
}
const View = fn(17).View;
const constants = fn(1073).CollectiblesMobileShopScreen;
const Constants = fn(1071);
({ AnalyticEvents: metroImportDefault, AnalyticsPages: closure_8 } = Constants);
const RewardFilterTypes = fn(6176).RewardFilterTypes;
const UserProfileSections = fn(8866).UserProfileSections;
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12 } = jsxProd);
const createStyles = fn(5310);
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
let closure_13 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/collectibles/native/useCollectiblesShopHeader.tsx");

export default function useCollectiblesShopHeader() {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  const currentScreen = obj.currentScreen;
  const navigation = currentScreen(1507).useNavigation();
  items = [navigation, currentScreen];
  const layoutEffect = noop.useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle() {
        return closure_2_11(CollectiblesShopHeaderTitle, { currentScreen });
      },
      headerRight() {
        return closure_2_11(CollectiblesShopHeaderRight, { currentScreen });
      },
    });
  }, items);
}
