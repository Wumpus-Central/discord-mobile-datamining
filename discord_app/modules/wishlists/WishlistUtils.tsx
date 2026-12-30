// discord_app/modules/wishlists/WishlistUtils.tsx
import util from "../../intl/index.native.tsx";
import StorefrontUtils from "../storefront/StorefrontUtils.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import SKURecord from "../skus/SKURecord.tsx";

require = fn;
let closure_4 = fn(8989).isCollectiblesWishlistItemRecord;
let closure_5 = fn(8990).isPremiumWishlistItemRecord;
const isSKUWishlistItemRecord = fn(8991).isSKUWishlistItemRecord;
const SKUProductLines = fn(1071).SKUProductLines;
const PremiumSubscriptionSKUs = fn(1394).PremiumSubscriptionSKUs;
const size = fn(2);
const result = size.fileFinishedImporting("modules/wishlists/WishlistUtils.tsx");

export function createNitroSuggestedSku() {
  const obj = {
    id: PremiumSubscriptionSKUs.TIER_2,
    productLine: SKUProductLines.PREMIUM,
    name: null,
    features: null,
    genres: null,
    manifests: null,
    availableRegions: null,
    locales: null,
    bundledSkuIds: null,
    selectedOptions: null,
    eligibleOffers: null,
    prices: null,
  };
  const intl = util.intl;
  obj.name = intl.string(util.t.lG6a5x);
  obj.features = new Set();
  set = new Set();
  obj.genres = new Set();
  obj.manifests = [];
  obj.availableRegions = [];
  obj.locales = [];
  obj.bundledSkuIds = [];
  obj.selectedOptions = [];
  obj.eligibleOffers = [];
  obj.prices = {};
  const set1 = new Set();
  return new SKURecord(obj);
}
export function isEligibleWishlistItemOnMobile(sku, isWishlistOwner) {
  isWishlistOwner = isWishlistOwner.isWishlistOwner;
  if (isSKUWishlistItemRecord(sku)) {
    if (sku.sku.productLine === SKUProductLines.SOCIAL_LAYER_GAME_ITEM) {
      if (!isWishlistOwner) {
        isWishlistOwner = StorefrontUtils.isSlayerSkuAvailableOnThisPlatform(sku.sku);
      }
      let tmp2 = isWishlistOwner;
    }
    return tmp2;
  }
  tmp2 = closure_4(sku);
  if (!tmp2) {
    tmp2 = closure_5(sku);
  }
}
export function getWishlistItemAccessibilityLabel(value) {
  const skuName = value.skuName;
  if (value.isOwned) {
    const intl = util.intl;
    const _HermesInternal = HermesInternal;
    let combined = "" + skuName + ", " + intl.string(util.t["6cfuDj"]);
  } else {
    combined = skuName;
  }
  return combined;
}
export function getRemoveFromWishlistAccessibilityLabel(skuId) {
  const intl = util.intl;
  const formatToPlainStringResult = intl.formatToPlainString(util.t["IBBF8/"], { productName: skuId.skuName });
  let combined = formatToPlainStringResult;
  if (skuId.isOwned) {
    const intl2 = util.intl;
    const _HermesInternal = HermesInternal;
    combined = "" + formatToPlainStringResult + ", " + intl2.string(util.t["6cfuDj"]);
  }
  return combined;
}
export function buildReorderedWishlistData(wishlist, items, findIndexResult, findIndexResult1) {
  if (findIndexResult < findIndexResult1) {
    let skuId;
    if (items[findIndexResult1] != null) {
      skuId = tmp6.skuId;
    }
    if (skuId == null) {
      skuId = null;
    }
    let skuId1;
    if (items[findIndexResult1 + 1] != null) {
      skuId1 = tmp9.skuId;
    }
    if (skuId1 == null) {
      skuId1 = null;
    }
    let skuId3 = skuId1;
    let skuId2 = skuId;
  } else {
    skuId2 = undefined;
    if (items[findIndexResult1 - 1] != null) {
      skuId2 = tmp.skuId;
    }
    if (skuId2 == null) {
      skuId2 = null;
    }
    skuId3 = undefined;
    if (items[findIndexResult1] != null) {
      skuId3 = tmp4.skuId;
    }
    if (skuId3 == null) {
      skuId3 = null;
    }
  }
  items = [...items];
  items.splice(findIndexResult1, 0, _slicedToArray(items.splice(findIndexResult, 1), 1)[0]);
  return { newWishlistData: wishlist.set("items", items), previousSkuId: skuId2, nextSkuId: skuId3 };
}
