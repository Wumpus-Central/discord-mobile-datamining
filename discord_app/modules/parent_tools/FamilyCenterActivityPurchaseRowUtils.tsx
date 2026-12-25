// === Module 17424: FamilyCenterActivityPurchaseRowUtils ===

// Module 17424 (FamilyCenterActivityPurchaseRowUtils)
import util from "util" /* 1114 */;
import AvatarUtils from "AvatarUtils" /* 1419 */;
import CollectiblesItemType from "CollectiblesItemType" /* 2121 */;
import PremiumUtils from "PremiumUtils" /* 2183 */;
import _modDef2935 from "module_2935" /* 2935 */;
import AvatarDecorationRecord from "AvatarDecorationRecord" /* 8529 */;
import ProfileEffectRecord from "ProfileEffectRecord" /* 8530 */;
import PremiumConstants from "PremiumConstants" /* 1394 */;
import size from "module_2" /* 2 */;

function getCollectibleTypeName(type) {
  if (CollectiblesItemType.CollectiblesItemType.AVATAR_DECORATION === type) {
    const intl5 = util.intl;
    return intl5.string(_modDef2935.obi47v);
  } else if (CollectiblesItemType.CollectiblesItemType.PROFILE_EFFECT === type) {
    const intl4 = util.intl;
    return intl4.string(_modDef2935.RX8BMR);
  } else if (CollectiblesItemType.CollectiblesItemType.NAMEPLATE === type) {
    const intl3 = util.intl;
    return intl3.string(_modDef2935.nNGEHk);
  } else if (CollectiblesItemType.CollectiblesItemType.BUNDLE === type) {
    const intl2 = util.intl;
    return intl2.string(_modDef2935.VS1fKo);
  } else if (CollectiblesItemType.CollectiblesItemType.PROFILE_FRAME === type) {
    const intl = util.intl;
    return intl.string(_modDef2935.JiIY1l);
  } else {
    return "";
  }
}
const isAvatarDecorationRecord = AvatarDecorationRecord.isAvatarDecorationRecord;
const isProfileEffectRecord = ProfileEffectRecord.isProfileEffectRecord;
({ PREMIUM_GUILD_SUBSCRIPTION_PLANS: hasOwnProperty, PREMIUM_PLANS: closure_6, PremiumSubscriptionSKUs: metroImportDefault, SubscriptionPlanInfo: closure_8 } = PremiumConstants);
const result = size.fileFinishedImporting("modules/parent_tools/FamilyCenterActivityPurchaseRowUtils.tsx");

export const PREVIEW_SIZE = 40;
export const NAMEPLATE_ASPECT_RATIO = 5.333333333333333;
export { getCollectibleTypeName };
export function getAvatarDecorationPreviewUrl(product) {
  if (0 === product.items.length) {
    return null;
  } else {
    const first = product.items[0];
    let avatarDecorationURL = null;
    if (isAvatarDecorationRecord(first)) {
      const obj2 = { avatarDecoration: null, size: 40, canAnimate: true };
      const obj3 = { asset: first.asset };
      obj2.avatarDecoration = obj3;
      avatarDecorationURL = AvatarUtils.getAvatarDecorationURL(obj2);
    }
    return avatarDecorationURL;
  }
}
export function getProfileEffectPreviewUrl(product) {
  if (0 === product.items.length) {
    return null;
  } else {
    const first = product.items[0];
    let thumbnailPreviewSrc = null;
    if (isProfileEffectRecord(first)) {
      thumbnailPreviewSrc = first.thumbnailPreviewSrc;
    }
    return thumbnailPreviewSrc;
  }
}
export function isGuildBoostSubscription(subscriptionPlanId) {
  if (null == subscriptionPlanId) {
    return false;
  } else {
    let skuId;
    if (dependencyMap[subscriptionPlanId] != null) {
      skuId = tmp2.skuId;
    }
    return skuId === constants.GUILD;
  }
}
export function getPurchaseDisplayInfo(name, subscriptionPlanId) {
  const isSubscription = null != subscriptionPlanId;
  if (null != name) {
    let displayName2 = name.name;
    const typeName = getCollectibleTypeName(name.type);
  } else {
    let tmp2 = isSubscription;
    if (isSubscription) {
      tmp2 = null != subscriptionPlanId;
    }
    if (tmp2) {
      if (set2.has(subscriptionPlanId)) {
        let displayName = PremiumUtils.getDisplayName(subscriptionPlanId);
        displayName2 = displayName;
      }
      let name1;
      if (dependencyMap[subscriptionPlanId] != null) {
        name1 = tmp10.name;
      }
      displayName = name1;
    }
  }
  return { displayName: displayName2, typeName, isSubscription };
}