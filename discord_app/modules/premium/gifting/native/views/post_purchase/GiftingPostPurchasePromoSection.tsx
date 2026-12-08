// discord_app/modules/premium/gifting/native/views/post_purchase/GiftingPostPurchasePromoSection.tsx
import applyDefault from "../../../../../../../_runtime/00012_apply.js";
import nativeDefault from "../../../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../../../intl/index.native.tsx";
import _modDef2978 from "../../../GiftingPostPurchase.messages.js";
import Text_Text from "../../../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../../../design/components/Button/native/Button.native.tsx";
import CheckmarkSmallIcon from "../../../../../../design/components/Icon/native/redesign/generated/CheckmarkSmallIcon.tsx";
import CollectiblesUtils from "../../../../../collectibles/CollectiblesUtils.tsx";
import useHandleUseNow from "../../../../../collectibles/native/useHandleUseNow.tsx";
import PremiumGiftPromotionDetails from "../../../../native/components/PremiumGiftPromotionDetails.tsx";
import GiftingPostPurchaseSectionDefault from "GiftingPostPurchaseSection.tsx";
import noop from "../../../../../../../_runtime/metro/00019__.js";

require = fn;
function UnlockedRewardAction(isPending) {
  isPending = isPending.isPending;
  ({ product, isEquipped } = isPending);
  const tmp = closure_6();
  const obj = useHandleUseNow;
  const handleUseNow = obj.useHandleUseNow({ product, onSuccess: applyDefault.noop });
  let isApplying = handleUseNow.isApplying;
  if (isEquipped) {
    const obj3 = { style: tmp.equipped, children: null };
    const obj4 = { size: "refresh_sm", color: nativeDefault.colors.ICON_FEEDBACK_POSITIVE };
    items = [React4(CheckmarkSmallIcon.CheckmarkSmallIcon, obj4)];
    const obj5 = { variant: "body-md/medium", color: "text-feedback-positive", children: null };
    const intl2 = util.intl;
    obj5.children = intl2.string(_modDef2978.tWnL3X);
    items[1] = React4(Text_Text.Text, obj5);
    obj3.children = items;
    let tmp9Result = hasOwnProperty(View, obj3);
  } else {
    tmp9Result = null;
    if (tmp7) {
      const obj6 = { variant: "primary", text: null, loading: null, disabled: null, onPress: null };
      const intl = util.intl;
      obj6.text = intl.string(util.t.MAS7uK);
      if (!isApplying) {
        isApplying = isPending;
      }
      obj6.loading = isApplying;
      obj6.disabled = isPending;
      obj6.onPress = tmp6;
      tmp9Result = React4(components_Button_Button.Button, obj6);
    }
  }
  return tmp9Result;
}
function GiftingPromoRewardRow(arg0) {
  ({ product, isUnlocked, onUnlock } = arg0);
  ({ isPending, isEquipped } = arg0);
  const tmp = closure_6();
  const obj = { style: tmp.reward, children: null };
  const obj2 = {
    style: tmp.rewardDetails,
    product,
    previewSize: 50,
    isLocked: !isUnlocked,
    title: product.name,
    titleVariant: "body-sm/semibold",
    subtitle: CollectiblesUtils.getCollectibleTypeLabel(product.type),
    subtitleColor: "text-muted",
  };
  items = [React4(PremiumGiftPromotionDetails.PremiumGiftPromotionCollectibleRewardDetails, obj2)];
  const obj4 = { style: tmp.rewardAction, children: null };
  if (isUnlocked) {
    const obj5 = { product, isPending, isEquipped };
    let tmp4Result = React4(UnlockedRewardAction, obj5);
  } else {
    tmp4Result = null;
    if (null != onUnlock) {
      const obj6 = { variant: "secondary", text: null, onPress: null };
      const intl = util.intl;
      obj6.text = intl.string(util.t.zA9d1J);
      obj6.onPress = onUnlock;
      tmp4Result = React4(components_Button_Button.Button, obj6);
    }
  }
  obj4.children = tmp4Result;
  items[1] = React4(View, obj4);
  obj.children = items;
  return hasOwnProperty(View, obj);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5189);
let obj2 = {
  rewards: { gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_12 },
  reward: null,
  rewardDetails: null,
  rewardAction: null,
  equipped: null,
};
let obj3 = { gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_12 };
obj2.reward = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj2.rewardDetails = { flex: 1, alignItems: "center" };
let obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj2.rewardAction = { minWidth: nativeDefault.space.PX_96 };
let obj5 = { minWidth: nativeDefault.space.PX_96 };
obj2.equipped = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "flex-end",
  gap: nativeDefault.space.PX_4,
};
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/premium/gifting/native/views/post_purchase/GiftingPostPurchasePromoSection.tsx",
);

export default function GiftingPostPurchasePromoSection(onUnlock) {
  onUnlock = onUnlock.onUnlock;
  importDefault = undefined;
  ({ claimedRewardSkuIds, currentUserId, isExpanded, onToggle } = onUnlock);
  const tmp = closure_6();
  const giftingPromotionState = onUnlock(13901).useGiftingPromotionState({ claimedRewardSkuIds, currentUserId });
  ({ rewards, isPromotionActive: c1 } = giftingPromotionState);
  ({ earnedCount, totalCount, timeRemaining } = giftingPromotionState);
  const obj2 = { id: null, isExpanded: null, onToggle: null, title: null, timeRemaining: null, children: null };
  let obj = onUnlock(13901);
  obj2.id = onUnlock(13892).GiftingPostPurchaseSectionKey.PROMO;
  obj2.isExpanded = isExpanded;
  obj2.onToggle = onToggle;
  const intl = onUnlock(1113).intl;
  obj2.title = intl.formatToPlainString(_modDef2978.J8HTtz, { earnedCount, totalCount });
  obj2.timeRemaining = timeRemaining;
  let tmp3 = GiftingPostPurchaseSectionDefault;
  obj2.children = closure_4(View, {
    style: tmp.rewards,
    children: rewards.map((isUnlocked) => {
      const product = isUnlocked.product;
      const obj = {
        product,
        isUnlocked: isUnlocked.isUnlocked,
        isPending: isUnlocked.isPending,
        isEquipped: isUnlocked.isEquipped,
        onUnlock: null,
      };
      let tmp3 = null;
      if (c1) {
        tmp3 = onUnlock;
      }
      obj.onUnlock = tmp3;
      return React4(GiftingPromoRewardRow, obj, product.skuId);
    }),
  });
  return closure_4(tmp3, obj2);
}
