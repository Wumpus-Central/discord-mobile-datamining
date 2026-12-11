// discord_app/modules/premium/gifting/utils/WishlistBannerUtils.tsx
import _mod19 from "../../../../../_runtime/metro/00019__.js";
import util from "../../../../intl/index.native.tsx";
import _modDef4989 from "../../../copy_experiments/copy_refresh_v2/CopyRefreshV3Splits.messages.js";
import CopyRefreshV3Split from "../../../copy_experiments/copy_refresh_v2/CopyRefreshV3Split.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const useMemo = _mod19.useMemo;
const BannerMode = {
  FULL_WISHLIST: "FULL_WISHLIST",
  MIXED: "MIXED",
  SHOP_ONLY: "SHOP_ONLY",
  SOCIAL_LAYER_STOREFRONT_RECOMMENDATIONS_ONLY: "SOCIAL_LAYER_STOREFRONT_RECOMMENDATIONS_ONLY",
};
let obj2 = { FULL_WISHLIST: null, MIXED: null, SHOP_ONLY: null, SOCIAL_LAYER_STOREFRONT_RECOMMENDATIONS_ONLY: null };
let obj3 = { title: null, getSubtitle: null, showIcons: false };
let intl = util.intl;
obj3.title = intl.string(util.t["7lZ31J"]);
obj3.getSubtitle = function getSubtitle(username) {
  const intl = util.intl;
  return intl.formatToPlainString(util.t.BjEX38, { username });
};
obj2.FULL_WISHLIST = obj3;
let obj4 = { title: null, getSubtitle: null, showIcons: true };
let intl2 = util.intl;
obj4.title = intl2.string(util.t.pWG4ze);
obj4.getSubtitle = function getSubtitle(username) {
  const intl = util.intl;
  return intl.formatToPlainString(CopyRefreshV3Split.pickCopyRefreshV3Split(util.t.dIDKgi, _modDef4989.uzcwjM), {
    username,
  });
};
obj2.MIXED = obj4;
let obj5 = { title: null, getSubtitle: null, showIcons: false };
let intl3 = util.intl;
obj5.title = intl3.string(util.t.SK5rmi);
obj5.getSubtitle = function getSubtitle(username) {
  const intl = util.intl;
  return intl.formatToPlainString(util.t.wyMp1j, { username });
};
obj2.SHOP_ONLY = obj5;
const obj6 = { title: null, getSubtitle: null, showIcons: false };
const intl4 = util.intl;
obj6.title = intl4.string(util.t.BCi1gT);
obj6.getSubtitle = function getSubtitle(username) {
  const intl = util.intl;
  return intl.formatToPlainString(util.t.BjEX38, { username });
};
obj2.SOCIAL_LAYER_STOREFRONT_RECOMMENDATIONS_ONLY = obj6;
const result = size.fileFinishedImporting("modules/premium/gifting/utils/WishlistBannerUtils.tsx");

export { BannerMode };
export const BANNER_CONFIG_MOBILE = obj2;
export function getBannerMode(wishlistInDmLength) {
  ({ totalUnownedWishlistItemCount, displayItems } = wishlistInDmLength);
  if (totalUnownedWishlistItemCount >= wishlistInDmLength.wishlistInDmLength) {
    let SHOP_ONLY = obj.FULL_WISHLIST;
  } else if (totalUnownedWishlistItemCount > 0) {
    SHOP_ONLY = obj.MIXED;
  } else {
    if (displayItems.length > 0) {
      if (
        displayItems.every((item) => {
          ({ sku, source } = item);
          let isGameItemSKUResult =
            source === totalUnownedWishlistItemCount(displayItems[4]).WishlistItemSource.POPULAR;
          if (isGameItemSKUResult) {
            isGameItemSKUResult = totalUnownedWishlistItemCount(displayItems[5]).isGameItemSKU(sku);
            const tmpResult = totalUnownedWishlistItemCount(displayItems[5]);
          }
          return isGameItemSKUResult;
        })
      ) {
        SHOP_ONLY = obj.SOCIAL_LAYER_STOREFRONT_RECOMMENDATIONS_ONLY;
      }
    }
    SHOP_ONLY = obj.SHOP_ONLY;
  }
  return SHOP_ONLY;
}
export function useWishlistBannerConfig(totalUnownedWishlistItemCount) {
  totalUnownedWishlistItemCount = totalUnownedWishlistItemCount.totalUnownedWishlistItemCount;
  const wishlistInDmLength = totalUnownedWishlistItemCount.wishlistInDmLength;
  const displayItems = totalUnownedWishlistItemCount.displayItems;
  const recipientName = totalUnownedWishlistItemCount.recipientName;
  items = [totalUnownedWishlistItemCount, wishlistInDmLength, displayItems];
  const tmp = recipientName(() => {
    if (totalUnownedWishlistItemCount >= wishlistInDmLength) {
      let SHOP_ONLY = obj.FULL_WISHLIST;
    } else if (tmp > 0) {
      SHOP_ONLY = obj.MIXED;
    } else {
      if (displayItems.length > 0) {
        if (
          displayItems.every((item) => {
            ({ sku, source } = item);
            let isGameItemSKUResult =
              source === totalUnownedWishlistItemCount(displayItems[4]).WishlistItemSource.POPULAR;
            if (isGameItemSKUResult) {
              isGameItemSKUResult = totalUnownedWishlistItemCount(displayItems[5]).isGameItemSKU(sku);
              const tmpResult = totalUnownedWishlistItemCount(displayItems[5]);
            }
            return isGameItemSKUResult;
          })
        ) {
          SHOP_ONLY = obj.SOCIAL_LAYER_STOREFRONT_RECOMMENDATIONS_ONLY;
        }
      }
      SHOP_ONLY = obj.SHOP_ONLY;
    }
    return SHOP_ONLY;
  }, items);
  closure_4 = tmp;
  const items1 = [tmp, recipientName];
  return recipientName(() => {
    if (obj.FULL_WISHLIST === closure_4) {
      const obj2 = { title: null, showIcons: false };
      const intl3 = util.intl;
      const obj3 = { username: recipientName };
      obj2.title = intl3.formatToPlainString(util.t["YcL/Vr"], obj3);
      return obj2;
    } else if (tmp2.MIXED === tmp) {
      const obj4 = { title: null, showIcons: true };
      const intl2 = util.intl;
      const obj5 = { username: recipientName };
      obj4.title = intl2.formatToPlainString(util.t.dIDKgi, obj5);
      return obj4;
    } else {
      obj = { title: null, showIcons: false };
      const intl = util.intl;
      obj.title = intl.string(util.t.BCi1gT);
      return obj;
    }
  }, items1);
}
