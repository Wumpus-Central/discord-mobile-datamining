// discord_app/modules/collectibles/native/ShelfBlock.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import AnalyticsLocationDefault from "../../app_analytics/AnalyticsLocation.tsx";
import CollectiblesActionCreators from "../CollectiblesActionCreators.tsx";
import CollectiblesAnalyticsContext from "../CollectiblesAnalyticsContext.tsx";
import CollectiblesShopCardV2Default from "CollectiblesShopCardV2.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import CollectiblesCategoryStore from "../CollectiblesCategoryStore.tsx";

require = fn;
function ListEdgeSpacer() {
  return React6(View, { style: closure_11().listEdgeSpacer });
}
function ListItemSeparator() {
  return React6(View, { style: closure_11().listItemSeparator });
}
const View = fn(17).View;
let closure_6 = fn(1073).CollectiblesMobileShopScreen;
const Constants = fn(1071);
({ AnalyticEvents: metroImportDefault, UserSettingsSections: closure_8 } = Constants);
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const createStyles = fn(5154);
let obj2 = {
  container: { width: "100%", paddingTop: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_16 },
  containerWithBackground: null,
  backgroundImage: null,
  header: null,
  headingWrapper: null,
  listEdgeSpacer: null,
  listItemSeparator: null,
};
let obj3 = { width: "100%", paddingTop: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_16 };
obj2.containerWithBackground = {
  marginTop: nativeDefault.space.PX_24,
  paddingTop: nativeDefault.space.PX_24,
  paddingBottom: nativeDefault.space.PX_24,
  overflow: "hidden",
};
obj2.backgroundImage = {
  position: "absolute",
  top: 0,
  left: 0,
  bottom: 0,
  minWidth: "100%",
  aspectRatio: 2.5,
  resizeMode: "cover",
};
let obj4 = {
  marginTop: nativeDefault.space.PX_24,
  paddingTop: nativeDefault.space.PX_24,
  paddingBottom: nativeDefault.space.PX_24,
  overflow: "hidden",
};
obj2.header = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_12,
  paddingHorizontal: nativeDefault.space.PX_16,
  marginBottom: nativeDefault.space.PX_16,
  zIndex: 1,
};
obj2.headingWrapper = { flexShrink: 1 };
let obj5 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_12,
  paddingHorizontal: nativeDefault.space.PX_16,
  marginBottom: nativeDefault.space.PX_16,
  zIndex: 1,
};
obj2.listEdgeSpacer = { width: nativeDefault.space.PX_16 };
let obj6 = { width: nativeDefault.space.PX_16 };
obj2.listItemSeparator = { width: nativeDefault.space.PX_12 };
let closure_11 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/collectibles/native/ShelfBlock.tsx");

export default function _default(block) {
  block = block.block;
  const screen = block.screen;
  const preferVCPrice = block.preferVCPrice;
  const tmp = closure_11();
  const navigation = block(preferVCPrice[8]).useNavigation();
  let obj = block(preferVCPrice[8]);
  let isInImprovedMobileShopLoading = block(preferVCPrice[9]).useIsInImprovedMobileShopLoading();
  let obj2 = block(preferVCPrice[9]);
  const collectiblesAnalyticsContext = block(preferVCPrice[10]).useCollectiblesAnalyticsContext();
  const obj3 = block(preferVCPrice[10]);
  let obj4 = block(preferVCPrice[11]);
  const analyticsLocations = screen(preferVCPrice[12])(
    screen(preferVCPrice[13]).COLLECTIBLES_SHOP_SHELF,
  ).analyticsLocations;
  const tmp8 = screen(preferVCPrice[12]);
  items = [collectiblesAnalyticsContext];
  const stateFromStores = block(preferVCPrice[14]).useStateFromStores(items, () => {
    let category;
    if (null != block.categorySkuId) {
      category = CollectiblesCategoryStore.getCategory(tmp.categorySkuId);
    }
    return category;
  });
  let tmp10 = screen(preferVCPrice[15])();
  closure_8 = tmp10;
  const items1 = [block.rankedSkuIds, tmp10];
  const memo = navigation.useMemo(() => closure_8(block.rankedSkuIds), items1);
  let obj5 = block(preferVCPrice[14]);
  const filteredAndSortedProducts = block(preferVCPrice[16]).useFilteredAndSortedProducts({ products: memo });
  const items2 = [stateFromStores, navigation, collectiblesAnalyticsContext, isInImprovedMobileShopLoading, , , ,];
  ({ categorySkuId: arr4[4], name: arr4[5] } = block);
  items2[6] = screen;
  items2[7] = analyticsLocations;
  const items3 = [block.name, preferVCPrice];
  const callback = navigation.useCallback(() => {
    let sessionId;
    if (collectiblesAnalyticsContext != null) {
      sessionId = collectiblesAnalyticsContext.sessionId;
    }
    const obj2 = {
      collectibles_shop_session_id: sessionId,
      page_type: screen,
      page_section: null,
      page_category: null,
      location_stack: null,
      cta_name: "shelf header shop all",
    };
    let pageSection;
    if (collectiblesAnalyticsContext != null) {
      pageSection = collectiblesAnalyticsContext.pageSection;
    }
    obj2.page_section = pageSection;
    let name;
    if (stateFromStores != null) {
      name = stateFromStores.name;
    }
    if (name == null) {
      name = block.name;
    }
    obj2.page_category = name;
    obj2.location_stack = analyticsLocations;
    AnalyticsUtilsDefault.track(constants.COLLECTIBLES_SHOP_ELEMENT_CLICKED, obj2);
    if (null != stateFromStores) {
      if (stateFromStores.isOrbsExclusive) {
        const obj4 = { analyticsLocations: null, analyticsSource: null, screen: null };
        items = [AnalyticsLocationDefault.COLLECTIBLES_SHOP];
        obj4.analyticsLocations = items;
        obj4.analyticsSource = AnalyticsLocationDefault.COLLECTIBLES_SHOP;
        obj4.screen = analyticsLocations.ORBS;
        const result = CollectiblesActionCreators.openCollectiblesShopMobile(obj4);
      } else {
        const obj6 = { category: stateFromStores, analyticsContext: collectiblesAnalyticsContext };
        navigation.navigate(constants2.COLLECTIBLES_SHOP_VIEW_ALL_CATEGORY_ITEMS, obj6);
      }
    } else {
      let tmp10 = isInImprovedMobileShopLoading;
      if (isInImprovedMobileShopLoading) {
        tmp10 = null != block.categorySkuId;
      }
      if (tmp10) {
        tmp10 = "" !== block.categorySkuId;
      }
      if (tmp10) {
        const obj10 = { categorySkuId: null, categoryName: null, analyticsContext: null };
        ({ categorySkuId: obj3.categorySkuId, name: obj3.categoryName } = block);
        obj10.analyticsContext = collectiblesAnalyticsContext;
        navigation.navigate(constants2.COLLECTIBLES_SHOP_VIEW_ALL_CATEGORY_ITEMS, obj10);
      }
    }
  }, items2);
  const callback1 = navigation.useCallback((arg0) => {
    ({ item, index } = arg0);
    const obj = {
      newValue: { tilePosition: index, pageSection: block.name },
      children: React6(CollectiblesShopCardV2Default, { product: item, preferVCPrice }),
    };
    return React6(CollectiblesAnalyticsContext.CollectiblesAnalyticsProvider, obj);
  }, items3);
  if (0 === filteredAndSortedProducts.length) {
    return null;
  } else {
    const items4 = [tmp.container];
    let containerWithBackground = tmp25;
    if (null != block.mobileBackgroundImage) {
      containerWithBackground = tmp.containerWithBackground;
    }
    items4[1] = containerWithBackground;
    const obj7 = { value: analyticsLocations, children: null };
    const obj8 = { style: items4, children: null };
    let tmp15Result = tmp25;
    if (null != block.mobileBackgroundImage) {
      tmp15Result = null != block.mobileBackgroundImage;
    }
    if (tmp15Result) {
      const obj9 = { style: tmp.backgroundImage, source: null };
      let obj10 = { uri: block.mobileBackgroundImage };
      obj9.source = obj10;
      tmp15Result = closure_9(tmp7(tmp3[20]), obj9);
    }
    const items5 = [tmp15Result, ,];
    const obj11 = { style: tmp.header, children: null };
    const obj12 = { style: tmp.headingWrapper, children: null };
    let tmp19;
    if (null != block.mobileBackgroundImage) {
      let str = block.titleColor;
      if (str == null) {
        str = "#ffffff";
      }
      const obj13 = { color: str };
      tmp19 = obj13;
    }
    const obj14 = { variant: "body-md/semibold", style: tmp19, children: block.name };
    obj12.children = closure_9(tmp2(tmp3[21]).Heading, obj14);
    const items6 = [closure_9(isInImprovedMobileShopLoading, obj12)];
    let showButton = block.showButton;
    if (showButton) {
      let tmp20 = null != stateFromStores;
      if (!tmp20) {
        if (isInImprovedMobileShopLoading) {
          isInImprovedMobileShopLoading = null != block.categorySkuId;
        }
        if (isInImprovedMobileShopLoading) {
          isInImprovedMobileShopLoading = "" !== block.categorySkuId;
        }
        tmp20 = isInImprovedMobileShopLoading;
      }
      showButton = tmp20;
    }
    if (showButton) {
      let str3 = "secondary";
      if (tmp25) {
        str3 = "primary-overlay";
      }
      const obj15 = { variant: str3, size: "sm", shrink: true, grow: false, text: null, onPress: null };
      const intl = tmp2(tmp3[23]).intl;
      obj15.text = intl.string(tmp2(tmp3[23]).t.xFcotU);
      obj15.onPress = callback;
      showButton = closure_9(tmp2(tmp3[22]).Button, obj15);
    }
    items6[1] = showButton;
    obj11.children = items6;
    items5[1] = closure_10(isInImprovedMobileShopLoading, obj11);
    const obj16 = { children: null };
    const obj17 = {
      horizontal: true,
      accessibilityRole: "list",
      accessibilityLabel: block.name,
      data: filteredAndSortedProducts,
      keyExtractor: tmp14,
      onScroll: obj4.useCollectiblesCoachmarkScrollDismissContext().handleDismissCoachmarkOnScroll,
      renderItem: callback1,
      decelerationRate: "fast",
      snapToInterval: tmp2(tmp3[19]).COLLECTIBLES_SHOP_CARD_WIDTH + tmp7(tmp3[7]).space.PX_12,
      showsHorizontalScrollIndicator: false,
      ListHeaderComponent: ListEdgeSpacer,
      ListFooterComponent: ListEdgeSpacer,
      ItemSeparatorComponent: ListItemSeparator,
    };
    obj16.children = closure_9(tmp2(tmp3[25]).FlashList, obj17);
    items5[2] = closure_9(tmp2(tmp3[24]).LayerScope, obj16);
    obj8.children = items5;
    obj7.children = closure_10(isInImprovedMobileShopLoading, obj8);
    return closure_9(tmp2(tmp3[12]).AnalyticsLocationProvider, obj7);
  }
  let obj6 = block(preferVCPrice[16]);
}
