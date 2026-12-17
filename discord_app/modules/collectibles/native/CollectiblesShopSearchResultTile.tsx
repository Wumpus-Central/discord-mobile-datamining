// discord_app/modules/collectibles/native/CollectiblesShopSearchResultTile.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import v1 from "../../../../_runtime/01272_v1.js";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import useInitialValueDefault from "../../../hooks/useInitialValue.tsx";
import openProductDetailsActionSheet from "openProductDetailsActionSheet.tsx";
import CollectiblesAnalyticsContext from "../CollectiblesAnalyticsContext.tsx";
import CollectiblesShopCardV2 from "CollectiblesShopCardV2.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const ShopCtaEnum = fn(1073).ShopCtaEnum;
const jsx = fn(21).jsx;
const createStyles = fn(5315);
let closure_7 = createStyles.createStyles((width) => {
  const obj = { tile: null, preview: null };
  const size = {
    width,
    height: width,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
    borderRadius: nativeDefault.radii.lg,
    overflow: "hidden",
  };
  obj.tile = size;
  const size1 = {
    position: "absolute",
    width: CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_WIDTH,
    height: CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_WIDTH,
    left: (width - CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_WIDTH) / 2,
    top: (width - CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_WIDTH) / 2,
    transform: null,
  };
  items = [{ scale: width / CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_WIDTH }];
  size1.transform = items;
  obj.preview = size1;
  return obj;
});
function CollectiblesShopSearchResultTileInner(product) {
  product = product.product;
  require = product;
  let analyticsLocations;
  const tmp = closure_7(product.size);
  const defaultVariantIndex = require("useDefaultVariantIndex").useDefaultVariantIndex(product);
  let obj = require("useDefaultVariantIndex");
  const selectedProduct = require("CollectiblesProductUtils").getSelectedProduct(product, defaultVariantIndex);
  let obj2 = require("CollectiblesProductUtils");
  const productPurchaseState = require("useProductPurchaseState").useProductPurchaseState(selectedProduct);
  ({ isPurchased, isPartiallyOwnedBundle } = productPurchaseState);
  let obj3 = require("useProductPurchaseState");
  const obj4 = require("useProductDisableState");
  const trackShopCardImpression = require("useTrackShopCardImpression").useTrackShopCardImpression(
    product,
    selectedProduct,
  );
  analyticsLocations = defaultVariantIndex(analyticsLocations[12])().analyticsLocations;
  const obj5 = require("useTrackShopCardImpression");
  const collectiblesAnalyticsContext = require("CollectiblesAnalyticsContext").useCollectiblesAnalyticsContext();
  const obj6 = require("CollectiblesAnalyticsContext");
  const trackShopCardClick = require("useTrackShopCardClick").useTrackShopCardClick({ product, analyticsLocations });
  items = [trackShopCardClick, product, defaultVariantIndex, analyticsLocations, collectiblesAnalyticsContext];
  const callback = collectiblesAnalyticsContext.useCallback(() => {
    trackShopCardClick(ShopCtaEnum.OPEN_DETAILS);
    ActionSheetActionCreatorsDefault.hideActionSheet();
    const obj3 = {
      product,
      initialVariantIndex: defaultVariantIndex,
      analyticsLocations,
      shopAnalyticsContext: collectiblesAnalyticsContext,
    };
    const result = openProductDetailsActionSheet.openProductDetailsActionSheet(obj3);
  }, items);
  const obj8 = {
    ref: trackShopCardImpression,
    style: tmp.tile,
    onPress: callback,
    activeOpacity: 0.8,
    accessibilityRole: "button",
    accessibilityLabel: null,
    children: null,
  };
  const obj7 = require("useTrackShopCardClick");
  obj8.accessibilityLabel = require("getProductName").getProductNameAndTypeLabel(selectedProduct);
  const obj10 = { style: tmp.preview, children: null };
  const obj11 = { product, isPurchased: null, isDisabled: null };
  const obj9 = require("getProductName");
  if (!isPurchased) {
    isPurchased = isPartiallyOwnedBundle;
  }
  obj11.isPurchased = isPurchased;
  obj11.isDisabled = obj4.useProductDisableState(selectedProduct.skuId).isDisabled;
  obj10.children = jsx(defaultVariantIndex(analyticsLocations[19]), { product, isPurchased: null, isDisabled: null });
  obj8.children = <tmp10 style={tmp.preview}>{null}</tmp10>;
  return jsx(require("Pressables").PressableOpacity, {
    ref: trackShopCardImpression,
    style: tmp.tile,
    onPress: callback,
    activeOpacity: 0.8,
    accessibilityRole: "button",
    accessibilityLabel: null,
    children: null,
  });
}
let size = fn(2);
let result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopSearchResultTile.tsx");

export default noop.memo((position) => {
  position = position.position;
  ({ product, size } = position);
  const tmpResult = useInitialValueDefault(v1.v4);
  const cardId = tmpResult;
  items = [tmpResult, position];
  const memo = noop.useMemo(() => ({ cardId, tilePosition: position }), items);
  return jsx(CollectiblesAnalyticsContext.CollectiblesAnalyticsProvider, {
    newValue: memo,
    children: <CollectiblesShopSearchResultTileInner product={product} size={size} />,
  });
});
