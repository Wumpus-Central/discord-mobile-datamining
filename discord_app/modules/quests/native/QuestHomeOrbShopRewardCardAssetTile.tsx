// discord_app/modules/quests/native/QuestHomeOrbShopRewardCardAssetTile.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import FractionalPremiumSKUs from "../../../../discord_common/js/shared/shared-constants/FractionalPremiumSKUs.tsx";
import CollectiblesItemType from "../../../../discord_common/js/shared/shared-constants/CollectiblesItemType.tsx";
import ColorUtils from "../../../utils/ColorUtils.tsx";
import useToken from "../../../design/tokens/native/useToken.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import CollectiblesProductUtils from "../../collectibles/utils/CollectiblesProductUtils.tsx";
import useShopProductItems from "../../collectibles/hooks/useShopProductItems.tsx";
import BundleSampleV2Default from "../../collectibles/native/BundleSampleV2.tsx";
import ProfileEffectSampleV2Default from "../../collectibles/native/ProfileEffectSampleV2.tsx";
import AvatarDecorationSampleV2Default from "../../collectibles/native/AvatarDecorationSampleV2.tsx";
import ProfileFrameSamplePreviewDefault from "../../collectibles/profile_frames/native/previews/ProfileFrameSamplePreview.tsx";
import NameplateCardPreviewDefault from "../../collectibles/nameplates/native/NameplateCardPreview.tsx";
import CollectiblesShopCardV2 from "../../collectibles/native/CollectiblesShopCardV2.tsx";
import useDefaultVariantIndex from "../../collectibles/hooks/useDefaultVariantIndex.tsx";
import _modDef9489 from "../../../../discord_assets/assets/orbs/orb_profile_badge_icon-2x.png.js";
import FractionalNitroCoinIllustration from "../../collectibles/native/FractionalNitroCoinIllustration.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function ProductPreviewInner(cardHeight) {
  ({ product, cardWidth } = cardHeight);
  cardHeight = cardHeight.cardHeight;
  const tmp = closure_10();
  const shopProductItems = useShopProductItems.useShopProductItems(product);
  items = [cardHeight, cardWidth];
  ({ firstProfileEffect, firstAvatarDecoration, firstNameplate } = shopProductItems);
  const memo = noop.useMemo(() => {
    const size = { width: cardWidth, height: cardHeight };
    return size;
  }, items);
  if (product.type === CollectiblesItemType.CollectiblesItemType.BUNDLE) {
    const obj2 = {
      deco: firstAvatarDecoration,
      pfx: firstProfileEffect,
      nameplate: firstNameplate,
      size: "small",
      previewAssets: product.previewAssets,
      disableStaticBackground: true,
      targetSize: memo,
    };
    return jsx(BundleSampleV2Default, {
      deco: firstAvatarDecoration,
      pfx: firstProfileEffect,
      nameplate: firstNameplate,
      size: "small",
      previewAssets: product.previewAssets,
      disableStaticBackground: true,
      targetSize: memo,
    });
  } else if (product.skuId === EXTERNAL_PRODUCT_SKU_IDS.ORB_PROFILE_BADGE) {
    const obj3 = { source: null, style: null };
    const obj4 = { uri: _modDef9489 };
    obj3.source = obj4;
    obj3.style = tmp.externalProductImage;
    return jsx(FastImageDefault, { source: null, style: null });
  } else {
    const ALL = FractionalPremiumSKUs.FractionalPremiumSKUsSets.ALL;
    if (ALL.has(product.skuId)) {
      let size = {
        skuId: product.skuId,
        width: FractionalNitroCoinIllustration.FRACTIONAL_NITRO_COIN_SIZE.CARD,
        height: FractionalNitroCoinIllustration.FRACTIONAL_NITRO_COIN_SIZE.CARD,
      };
      return jsx(FractionalNitroCoinIllustration.FractionalNitroCoinIllustration, {
        skuId: product.skuId,
        width: FractionalNitroCoinIllustration.FRACTIONAL_NITRO_COIN_SIZE.CARD,
        height: FractionalNitroCoinIllustration.FRACTIONAL_NITRO_COIN_SIZE.CARD,
      });
    } else {
      const first = _slicedToArray(product.items, 1)[0];
      let type;
      if (first != null) {
        type = first.type;
      }
      if (CollectiblesItemType.CollectiblesItemType.AVATAR_DECORATION === type) {
        const obj5 = { item: first, size: 100 };
        return jsx(AvatarDecorationSampleV2Default, { item: first, size: 100 });
      } else if (CollectiblesItemType.CollectiblesItemType.PROFILE_EFFECT === type) {
        const obj6 = { style: tmp.profileEffectContainer, children: null };
        const obj7 = { item: first, hideBackground: true };
        obj6.children = jsx(ProfileEffectSampleV2Default, { item: first, hideBackground: true });
        return <hasOwnProperty style={tmp.profileEffectContainer}>{null}</hasOwnProperty>;
      } else if (CollectiblesItemType.CollectiblesItemType.PROFILE_FRAME === type) {
        const obj8 = { style: tmp.profileFrameContainer, children: null };
        const obj9 = {
          profileFrame: first,
          previewWidth: CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_WIDTH - PX_32,
          previewHeight: diff,
          profileBackgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
        };
        obj8.children = jsx(ProfileFrameSamplePreviewDefault, {
          profileFrame: first,
          previewWidth: CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_WIDTH - PX_32,
          previewHeight: diff,
          profileBackgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
        });
        return <hasOwnProperty style={tmp.profileFrameContainer}>{null}</hasOwnProperty>;
      } else if (CollectiblesItemType.CollectiblesItemType.NAMEPLATE === type) {
        const obj10 = { item: first };
        return jsx(NameplateCardPreviewDefault, { item: first });
      } else {
        return null;
      }
    }
  }
}
get_ActivityIndicator = fn(17);
({ View: hasOwnProperty, StyleSheet } = get_ActivityIndicator);
const EXTERNAL_PRODUCT_SKU_IDS = fn(1073).EXTERNAL_PRODUCT_SKU_IDS;
const jsx = fn(21).jsx;
const diff = fn(9483).COLLECTIBLES_SHOP_CARD_HEIGHT - 2 * nativeDefault.space.PX_16;
const PX_32 = nativeDefault.space.PX_32;
const createStyles = fn(5204);
let obj = {
  assetContainer: null,
  overlayContainer: null,
  profileEffectContainer: null,
  profileFrameContainer: null,
  externalProductImage: null,
};
let size = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  overflow: "hidden",
  height: "100%",
  width: "100%",
  borderRadius: nativeDefault.radii.sm,
};
obj.assetContainer = size;
let obj3 = {};
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3.justifyContent = "center";
obj3.alignItems = "center";
obj3.width = "100%";
obj3.height = "100%";
obj.overlayContainer = obj3;
const size1 = { width: "100%", height: "100%", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj.profileEffectContainer = size1;
obj.profileFrameContainer = { width: "100%", height: diff, alignItems: "center" };
obj.externalProductImage = { width: 80, height: 80, resizeMode: "contain" };
let closure_10 = createStyles.createStyles(obj);
size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestHomeOrbShopRewardCardAssetTile.tsx");

export default noop.memo(function QuestHomeOrbShopRewardCardAssetTile(product) {
  product = product.product;
  ({ cardWidth, cardHeight } = product);
  const tmp = closure_10();
  const defaultVariantIndex = useDefaultVariantIndex.useDefaultVariantIndex(product);
  const selectedProduct = CollectiblesProductUtils.getSelectedProduct(product, defaultVariantIndex);
  const productType = CollectiblesProductUtils.getProductType(selectedProduct);
  const obj4 = ColorUtils;
  const obj5 = ColorUtils;
  if (productType !== CollectiblesItemType.CollectiblesItemType.PROFILE_EFFECT) {
    if (productType !== CollectiblesItemType.CollectiblesItemType.PROFILE_FRAME) {
      let str = "75%";
    }
    const obj7 = {
      style: null,
      importantForAccessibility: "no-hide-descendants",
      accessibilityElementsHidden: true,
      children: null,
    };
    items = [tmp.assetContainer];
    const obj8 = { backgroundColor: hexToRgbaStringResult };
    items[1] = obj8;
    obj7.style = items;
    const obj9 = {
      style: null,
      renderToHardwareTextureAndroid: true,
      needsOffscreenAlphaCompositing: true,
      children: null,
    };
    const items1 = [tmp.overlayContainer];
    const obj10 = { height: str };
    items1[1] = obj10;
    obj9.style = items1;
    const obj11 = { product: selectedProduct, cardWidth, cardHeight };
    obj9.children = <ProductPreviewInner product={selectedProduct} cardWidth={cardWidth} cardHeight={cardHeight} />;
    obj7.children = (
      <hasOwnProperty style={null} renderToHardwareTextureAndroid needsOffscreenAlphaCompositing>
        {null}
      </hasOwnProperty>
    );
    return (
      <hasOwnProperty style={null} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
        {null}
      </hasOwnProperty>
    );
  }
  str = "100%";
  hexToRgbaStringResult = obj4.hexToRgbaString(
    obj5.hexWithOpacity(useToken.useToken(nativeDefault.colors.BACKGROUND_BASE_LOW), 1),
  );
});
