// discord_app/modules/game_profile/native/components/GameProfileShopCarousel.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsLocationDefault from "../../../app_analytics/AnalyticsLocation.tsx";
import CollectiblesActionCreators from "../../../collectibles/CollectiblesActionCreators.tsx";
import GameProfileAnalyticUtils from "../../GameProfileAnalyticUtils.tsx";
import GameProfileSection from "GameProfileSection.tsx";
import GameProfileSkeletonCardRowDefault from "GameProfileSkeletonCardRow.tsx";
import CollectiblesShopCardV2 from "../../../collectibles/native/CollectiblesShopCardV2.tsx";
import SkeletonCardDefault from "../../../collectibles/native/SkeletonCard.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function HorizontalSpacing() {
  return <View style={closure_7().horizontalSpacing} />;
}
function GameProfileShopCarouselContent(trackAction) {
  ({ collectionId, closeModal } = trackAction);
  trackAction = trackAction.trackAction;
  const tmp = closure_7();
  dependencyMap = tmp;
  const gameProfileShopCollectionProducts = closeModal(9561).useGameProfileShopCollectionProducts(collectionId);
  const products = gameProfileShopCollectionProducts.products;
  items = [trackAction, closeModal];
  if (gameProfileShopCollectionProducts.isLoading) {
    let tmp6 = <closure_8 />;
  } else {
    tmp6 = null;
    if (0 !== products.length) {
      const obj3 = { style: null, headerStyle: null, title: null, onPressViewAll: null, children: null };
      ({ container: obj2.style, header: obj2.headerStyle } = tmp);
      const intl = closeModal(1113).intl;
      obj3.title = intl.string(closeModal(1113).t["5DYPT8"]);
      obj3.onPressViewAll = tmp5;
      const obj5 = {
        horizontal: true,
        renderScrollComponent: trackAction(9443),
        data: products,
        renderItem(item) {
          item = item.item;
          return jsx(trackAction(card[5]), {
            solidBackground: true,
            cardStyle: card.card,
            product: item,
            hideWishlistButton: true,
            hidePrice: true,
            onPress() {
              trackAction(GameProfileAnalyticUtils.GameProfileTrackActionActions.DiscordCollectiblesShop);
              closeModal();
              const obj2 = { analyticsLocations: null, analyticsSource: null, initialProductSkuId: null };
              items = [AnalyticsLocationDefault.GAME_PROFILE];
              obj2.analyticsLocations = items;
              obj2.analyticsSource = AnalyticsLocationDefault.GAME_PROFILE;
              obj2.initialProductSkuId = item.skuId;
              CollectiblesActionCreators.openCollectiblesShop(obj2);
            },
          });
        },
        showsHorizontalScrollIndicator: false,
        ItemSeparatorComponent: HorizontalSpacing,
        ListHeaderComponent: HorizontalSpacing,
        ListFooterComponent: HorizontalSpacing,
        decelerationRate: "fast",
        snapToInterval: closeModal(9519).COLLECTIBLES_SHOP_CARD_WIDTH + closeModal(9519).COLLECTIBLES_SHOP_CARD_GAP,
        maintainVisibleContentPosition,
      };
      obj3.children = jsx(
        closeModal(7621).FlashList,
        {
          horizontal: true,
          renderScrollComponent: trackAction(9443),
          data: products,
          renderItem(item) {
            item = item.item;
            return jsx(trackAction(card[5]), {
              solidBackground: true,
              cardStyle: card.card,
              product: item,
              hideWishlistButton: true,
              hidePrice: true,
              onPress() {
                trackAction(GameProfileAnalyticUtils.GameProfileTrackActionActions.DiscordCollectiblesShop);
                closeModal();
                const obj2 = { analyticsLocations: null, analyticsSource: null, initialProductSkuId: null };
                items = [AnalyticsLocationDefault.GAME_PROFILE];
                obj2.analyticsLocations = items;
                obj2.analyticsSource = AnalyticsLocationDefault.GAME_PROFILE;
                obj2.initialProductSkuId = item.skuId;
                CollectiblesActionCreators.openCollectiblesShop(obj2);
              },
            });
          },
          showsHorizontalScrollIndicator: false,
          ItemSeparatorComponent: HorizontalSpacing,
          ListHeaderComponent: HorizontalSpacing,
          ListFooterComponent: HorizontalSpacing,
          decelerationRate: "fast",
          snapToInterval: closeModal(9519).COLLECTIBLES_SHOP_CARD_WIDTH + closeModal(9519).COLLECTIBLES_SHOP_CARD_GAP,
          maintainVisibleContentPosition,
        },
        collectionId,
      );
      tmp6 = jsx(trackAction(9495), {
        style: null,
        headerStyle: null,
        title: null,
        onPressViewAll: null,
        children: null,
      });
      const tmp11 = trackAction(9495);
    }
  }
  return tmp6;
}
const View = fn(17).View;
const jsx = fn(21).jsx;
const maintainVisibleContentPosition = { disabled: true };
const createStyles = fn(5238);
let obj = {
  container: { gap: nativeDefault.space.PX_8, marginHorizontal: -1 * nativeDefault.space.PX_16 },
  header: null,
  card: null,
  skeletonCards: null,
  horizontalSpacing: null,
};
let obj3 = { gap: nativeDefault.space.PX_8, marginHorizontal: -1 * nativeDefault.space.PX_16 };
obj.header = { paddingHorizontal: nativeDefault.space.PX_8, marginHorizontal: nativeDefault.space.PX_16 };
const obj4 = { paddingHorizontal: nativeDefault.space.PX_8, marginHorizontal: nativeDefault.space.PX_16 };
obj.card = { borderRadius: nativeDefault.radii.lg };
let obj5 = { borderRadius: nativeDefault.radii.lg };
obj.skeletonCards = { paddingHorizontal: fn(9519).COLLECTIBLES_SHOP_CARD_GAP };
const obj6 = { paddingHorizontal: fn(9519).COLLECTIBLES_SHOP_CARD_GAP };
obj.horizontalSpacing = { width: fn(9519).COLLECTIBLES_SHOP_CARD_GAP };
let closure_7 = createStyles.createStyles(obj);
let closure_8 = noop.memo(function GameProfileShopCarouselSkeleton() {
  const tmp = closure_7();
  const obj = {
    style: tmp.container,
    headerStyle: tmp.header,
    showViewAllSkeleton: true,
    skeletonTitleWidth: 118,
    children: null,
  };
  const obj2 = {
    gap: CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_GAP,
    contentContainerStyle: tmp.skeletonCards,
    children: Array.from({ length: 4 }, (arg0, key) => jsx(SkeletonCardDefault, {}, key)),
  };
  obj.children = jsx(GameProfileSkeletonCardRowDefault, {
    gap: CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_GAP,
    contentContainerStyle: tmp.skeletonCards,
    children: Array.from({ length: 4 }, (arg0, key) => jsx(SkeletonCardDefault, {}, key)),
  });
  return jsx(GameProfileSection.GameProfileSectionSkeleton, {
    style: tmp.container,
    headerStyle: tmp.header,
    showViewAllSkeleton: true,
    skeletonTitleWidth: 118,
    children: null,
  });
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_profile/native/components/GameProfileShopCarousel.tsx");

export default function GameProfileShopCarousel(game) {
  game = game.game;
  let first;
  ({ closeModal, trackAction } = game);
  if (game != null) {
    const shopCollectionIds = game.shopCollectionIds;
    if (shopCollectionIds != null) {
      first = shopCollectionIds[0];
    }
  }
  let tmp2 = null;
  if (null != first) {
    const obj = { collectionId: first, closeModal, trackAction };
    tmp2 = <GameProfileShopCarouselContent collectionId={first} closeModal={closeModal} trackAction={trackAction} />;
  }
  return tmp2;
}
