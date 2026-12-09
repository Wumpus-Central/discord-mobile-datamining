// discord_app/modules/quests/native/QuestHomeOrbShopCarousel.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import CollectiblesAnalyticsContext from "../../collectibles/CollectiblesAnalyticsContext.tsx";
import SkeletonCardDefault from "../../collectibles/native/SkeletonCard.tsx";
import AnalyticsActions from "../lib/analytics/AnalyticsActions.tsx";
import AnalyticsTypes from "../lib/analytics/AnalyticsTypes.tsx";
import useRecentOrbShopProducts from "../../collectibles/native/hooks/useRecentOrbShopProducts.tsx";
import QuestHomeOrbShopRewardCardDefault from "QuestHomeOrbShopRewardCard.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import BountyStore from "../BountyStore.tsx";
import QuestStore from "../QuestStore.tsx";

require = fn;
function ListEdgeSpacer(width) {
  return React6(View, { style: { width: width.width } });
}
function ItemSeparator() {
  const obj = { style: { width: PX_12 } };
  return React6(View, obj);
}
function QuestHomeOrbShopCarouselHeading(orbAmount) {
  const obj = {
    style: { paddingHorizontal: PX_20, marginTop: 0, marginBottom: nativeDefault.space.PX_8 },
    children: null,
  };
  const obj3 = { variant: "body-sm/semibold", color: "text-strong", children: null };
  const intl = util.intl;
  const obj4 = { orbAmount: orbAmount.orbRewardAmount, productNamePlural: null };
  const intl2 = util.intl;
  obj4.productNamePlural = intl2.string(util.t["JDvNF+"]);
  obj3.children = intl.format(util.t.kJtgUW, obj4);
  obj.children = React6(Text_Text.Heading, obj3);
  return React6(View, obj);
}
function QuestHomeOrbShopCarouselPlaceholder(cardWidth) {
  cardWidth = cardWidth.cardWidth;
  const cardHeight = cardWidth.cardHeight;
  const listEdgeSpacing = cardWidth.listEdgeSpacing;
  items = [cardWidth, cardHeight];
  ({ listStyle, cardStride } = cardWidth);
  const callback = noop.useCallback(() => {
    const size = { width: cardWidth, height: cardHeight };
    return React6(SkeletonCardDefault, size);
  }, items);
  const items1 = [listEdgeSpacing];
  const callback1 = noop.useCallback((arg0) => "placeholder-" + arg0, []);
  const items2 = [listEdgeSpacing];
  const callback2 = noop.useCallback(() => React6(ListEdgeSpacer, { width: listEdgeSpacing }), items1);
  const callback3 = noop.useCallback(() => React6(ListEdgeSpacer, { width: listEdgeSpacing }), items2);
  const obj = {
    horizontal: true,
    accessibilityRole: "list",
    accessibilityLabel: null,
    accessibilityState: null,
    data: null,
    keyExtractor: null,
    renderItem: null,
    style: null,
    contentContainerStyle: null,
    decelerationRate: "fast",
    snapToInterval: null,
    showsHorizontalScrollIndicator: false,
    ListHeaderComponent: null,
    ListFooterComponent: null,
    ItemSeparatorComponent: null,
  };
  const intl = cardWidth(listEdgeSpacing[11]).intl;
  obj.accessibilityLabel = intl.string(cardWidth(listEdgeSpacing[11]).t.hVV8Wi);
  obj.accessibilityState = { busy: true };
  obj.data = data;
  obj.keyExtractor = callback1;
  obj.renderItem = callback;
  const items3 = [listStyle, contentContainerStyle];
  obj.style = items3;
  obj.contentContainerStyle = contentContainerStyle;
  obj.snapToInterval = cardStride;
  obj.ListHeaderComponent = callback2;
  obj.ListFooterComponent = callback3;
  obj.ItemSeparatorComponent = ItemSeparator;
  return closure_9(cardWidth(listEdgeSpacing[13]).FlashList, obj);
}
const View = fn(17).View;
const BOUNTY_ORB_AMOUNT = fn(6069).BOUNTY_ORB_AMOUNT;
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const PX_20 = nativeDefault.space.PX_20;
const PX_12 = nativeDefault.space.PX_12;
const contentContainerStyle = { backgroundColor: "transparent" };
const data = Array.from({ length: fn(17072).MIN_PRODUCTS_FOR_ORB_SHOP_CAROUSEL }, (arg0, arg1) => arg1);
let size = fn(2);
let result = size.fileFinishedImporting("modules/quests/native/QuestHomeOrbShopCarousel.tsx");

export default function QuestHomeOrbShopCarousel(showOrbShopPlaceholderCarousel) {
  ({ orbShopProducts, obtainableOrbRewards } = showOrbShopPlaceholderCarousel);
  let flag = showOrbShopPlaceholderCarousel.showOrbShopPlaceholderCarousel;
  if (flag === undefined) {
    flag = false;
  }
  closure_10 = undefined;
  dependencyMap = PX_20;
  const COLLECTIBLES_SHOP_CARD_WIDTH = obtainableOrbRewards(9483).COLLECTIBLES_SHOP_CARD_WIDTH;
  const COLLECTIBLES_SHOP_CARD_HEIGHT = obtainableOrbRewards(9483).COLLECTIBLES_SHOP_CARD_HEIGHT;
  const sum = COLLECTIBLES_SHOP_CARD_WIDTH + PX_12;
  c5 = sum;
  items = [COLLECTIBLES_SHOP_CARD_HEIGHT];
  const memo = COLLECTIBLES_SHOP_CARD_HEIGHT.useMemo(() => ({ height: COLLECTIBLES_SHOP_CARD_HEIGHT }), items);
  const items1 = [PX_20];
  const items2 = [PX_20];
  const callback = COLLECTIBLES_SHOP_CARD_HEIGHT.useCallback(() => React6(ListEdgeSpacer, { width }), items1);
  const callback1 = COLLECTIBLES_SHOP_CARD_HEIGHT.useCallback(() => React6(ListEdgeSpacer, { width }), items2);
  const tmp8 = COLLECTIBLES_SHOP_CARD_WIDTH(COLLECTIBLES_SHOP_CARD_HEIGHT.useState(0), 2);
  const first = tmp8[0];
  closure_7 = tmp8[1];
  const length = orbShopProducts.length;
  const ref = COLLECTIBLES_SHOP_CARD_HEIGHT.useRef(false);
  let tmp10 = obtainableOrbRewards > 0;
  if (tmp10) {
    let tmp11 = flag;
    if (!flag) {
      tmp11 = length > 0;
    }
    tmp10 = tmp11;
  }
  closure_10 = tmp10;
  const items3 = [length, tmp10, obtainableOrbRewards, flag];
  const effect = obj.useEffect(() => {
    let current = ref.current;
    if (!current) {
      current = !closure_10;
    }
    if (!current) {
      current = flag;
    }
    if (!current) {
      ref.current = true;
      const obj2 = { obtainableOrbRewards, carouselSize: length, isPlaceholderCarousel: false };
      const result = AnalyticsActions.trackQuestHomeOrbShopCarouselViewed(obj2);
    }
  }, items3);
  const items4 = [first, sum, length];
  const items5 = [COLLECTIBLES_SHOP_CARD_HEIGHT, COLLECTIBLES_SHOP_CARD_WIDTH];
  const callback2 = obj.useCallback((nativeEvent) => {
    const rounded = Math.round(nativeEvent.nativeEvent.contentOffset.x / c5);
    if (rounded !== first) {
      let result = dependencyMap;
      if (rounded > tmp2) {
        let LEFT = AnalyticsTypes.HorizontalScrollingDirection.RIGHT;
      } else {
        LEFT = AnalyticsTypes.HorizontalScrollingDirection.LEFT;
      }
      const obj2 = { scrollingDirection: LEFT, carouselPosition: rounded, carouselSize: length };
      result = AnalyticsActions.trackQuestHomeOrbShopCarouselScroll(obj2);
      closure_7(rounded);
    }
  }, items4);
  const callback3 = obj.useCallback((arg0) => {
    ({ item, index } = arg0);
    const obj = {
      newValue: { tilePosition: index, pageSection: "quest_home_orb_shop" },
      children: React6(QuestHomeOrbShopRewardCardDefault, {
        product: item,
        cardWidth: COLLECTIBLES_SHOP_CARD_WIDTH,
        cardHeight: COLLECTIBLES_SHOP_CARD_HEIGHT,
      }),
    };
    return React6(CollectiblesAnalyticsContext.CollectiblesAnalyticsProvider, obj);
  }, items5);
  if (!tmp10) {
    return null;
  } else {
    let obj2 = { theme: obtainableOrbRewards(16608).ThemeTypes.ONYX, children: null };
    const obj3 = { orbRewardAmount: obtainableOrbRewards };
    const items6 = [ref(QuestHomeOrbShopCarouselHeading, obj3)];
    let obj4 = { style: memo, children: null };
    if (flag) {
      const obj5 = {
        listStyle: memo,
        cardWidth: COLLECTIBLES_SHOP_CARD_WIDTH,
        cardHeight: COLLECTIBLES_SHOP_CARD_HEIGHT,
        cardStride: sum,
        listEdgeSpacing: PX_20,
      };
      let tmp16Result = tmp16(QuestHomeOrbShopCarouselPlaceholder, obj5);
    } else {
      const obj6 = {
        horizontal: true,
        accessibilityRole: "list",
        accessibilityLabel: null,
        data: null,
        keyExtractor: null,
        renderItem: null,
        style: null,
        contentContainerStyle: null,
        decelerationRate: "fast",
        snapToInterval: null,
        showsHorizontalScrollIndicator: false,
        ListHeaderComponent: null,
        ListFooterComponent: null,
        ItemSeparatorComponent: null,
        onMomentumScrollEnd: null,
      };
      const intl = obtainableOrbRewards(1113).intl;
      obj6.accessibilityLabel = intl.string(obtainableOrbRewards(1113).t.hVV8Wi);
      obj6.data = orbShopProducts;
      obj6.keyExtractor = tmp15;
      obj6.renderItem = callback3;
      const items7 = [memo, contentContainerStyle];
      obj6.style = items7;
      obj6.contentContainerStyle = contentContainerStyle;
      obj6.snapToInterval = sum;
      obj6.ListHeaderComponent = callback;
      obj6.ListFooterComponent = callback1;
      obj6.ItemSeparatorComponent = ItemSeparator;
      obj6.onMomentumScrollEnd = callback2;
      tmp16Result = tmp16(obtainableOrbRewards(7587).FlashList, obj6);
    }
    const obj7 = { children: null };
    obj4.children = tmp16Result;
    obj4 = tmp16(tmp18, obj4);
    items6[1] = obj4;
    obj7.children = items6;
    obj2.children = closure_10(c5, obj7);
    ref(obtainableOrbRewards(5264).ThemeContextProvider, obj2);
  }
}
export function useQuestHomeOrbShopCarouselData(enabled) {
  items = [BountyStore, QuestStore];
  const stateFromStores = initialize.useStateFromStores(items, () => {
    let num = 0;
    for (const item10008 of tmp) {
      let isAdContentDismissedResult = adContentDismissed.isAdContentDismissed(item10008.id);
      if (!isAdContentDismissedResult) {
        isAdContentDismissedResult = bountyCompleted.isBountyCompleted(item10008.id);
      }
      if (!isAdContentDismissedResult) {
        num = num + BOUNTY_ORB_AMOUNT;
      }
      continue;
    }
    return num;
  });
  const recentOrbShopProducts = useRecentOrbShopProducts.useRecentOrbShopProducts({ enabled: enabled.enabled });
  return {
    products: recentOrbShopProducts.products,
    obtainableOrbRewards: stateFromStores,
    showPlaceholderCarousel: recentOrbShopProducts.showPlaceholderCarousel,
  };
}
