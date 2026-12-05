// discord_app/modules/premium/native/gifting/PremiumGiftSuccess.tsx
import _modDef38 from "../../../../../_runtime/metro/00038__.js";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import dismissible_content from "../../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/dismissible_content.tsx";
import DismissibleContentUtils from "../../../dismissible_content/DismissibleContentUtils.tsx";
import useShouldShowGiftingPromotionDecoDefault from "../../gifting/native/hooks/useShouldShowGiftingPromotionDeco.tsx";
import useGiftingPromotionConfigDefault from "../../gifting/hooks/useGiftingPromotionConfig.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import PromotionsStore from "../../promotions/PromotionsStore.tsx";

require = fn;
const View = fn(17).View;
const ContentDismissActionType = fn(5032).ContentDismissActionType;
const jsxProd = fn(21);
({ jsx: metroImportDefault, Fragment: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5186);
let closure_10 = createStyles.createStyles((arg0) => {
  const obj = {
    bodyContainer: {
      backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
      paddingHorizontal: nativeDefault.space.PX_16,
      flex: 1,
      alignContent: "center",
      justifyContent: "center",
      flexGrow: 1,
    },
    actionContainer: null,
  };
  const obj2 = {
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
    paddingHorizontal: nativeDefault.space.PX_16,
    flex: 1,
    alignContent: "center",
    justifyContent: "center",
    flexGrow: 1,
  };
  const merged = Object.assign(nativeDefault.shadows.SHADOW_TOP_LOW);
  obj.actionContainer = {
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
    paddingTop: nativeDefault.space.PX_16,
    paddingBottom: arg0 + nativeDefault.space.PX_16,
    paddingHorizontal: nativeDefault.space.PX_16,
    gap: nativeDefault.space.PX_8,
  };
  return obj;
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/premium/native/gifting/PremiumGiftSuccess.tsx");

export default function PremiumGiftSuccess() {
  const tmp3 = closure_10(useSafeAreaInsetsDefault().bottom);
  const nativeGiftContext = selectedGiftingPromotionReward(10369).useNativeGiftContext();
  ({ recipientUser, giftCodeRecord, selectedGiftingPromotionReward } = nativeGiftContext);
  ({ order, recipientUserId, premiumType, planInterval, prePurchaseGiftingBadgeProgress } = nativeGiftContext);
  _modDef38(null != giftCodeRecord, "Gift code record cannot be null on success screen");
  items = [selectedGiftingPromotionReward];
  const memo = stateFromStores.useMemo(() => {
    if (null != selectedGiftingPromotionReward) {
      items = [tmp];
      let items1 = items;
    } else {
      items1 = [];
    }
    return items1;
  }, items);
  let obj = selectedGiftingPromotionReward(10369);
  let obj2 = stateFromStores;
  const obj4 = { location: "PremiumGiftSuccess", isDMGift: null != recipientUserId, hasOrbsReward: null };
  let someResult;
  if (order != null) {
    const billing_facet = order.billing_facet;
    if (billing_facet != null) {
      const invoice_preview = billing_facet.invoice_preview;
      if (invoice_preview != null) {
        const line_items = invoice_preview.line_items;
        someResult = line_items.some((orbs_reward) => {
          let tmp = null != orbs_reward.orbs_reward;
          if (tmp) {
            tmp = orbs_reward.orbs_reward > 0;
          }
          return tmp;
        });
      }
    }
  }
  obj4.hasOrbsReward = someResult;
  const isEligibleForGiftingPostPurchaseStep =
    selectedGiftingPromotionReward(13833).useIsEligibleForGiftingPostPurchaseStep(obj4);
  const tmp10 = useGiftingPromotionConfigDefault();
  importDefault = tmp10;
  const tmp11 = useShouldShowGiftingPromotionDecoDefault();
  dependencyMap = tmp11;
  const obj3 = selectedGiftingPromotionReward(13833);
  const getOrFetchPurchase = selectedGiftingPromotionReward(10386).useGetOrFetchPurchase(
    selectedGiftingPromotionReward,
    false,
  );
  const tmp4Result = selectedGiftingPromotionReward(10386);
  let items1 = [PromotionsStore];
  stateFromStores = selectedGiftingPromotionReward(504).useStateFromStores(items1, () => {
    giftPromotion = giftPromotion.getGiftPromotion();
    let id;
    if (giftPromotion != null) {
      id = giftPromotion.id;
    }
    return id;
  });
  const items2 = [tmp11, tmp10, stateFromStores];
  const effect = obj2.useEffect(() => {
    let tmp = null != reminderNotice && null != reminderNotice.reminderNotice && closure_2;
    if (tmp) {
      tmp = null != stateFromStores;
    }
    if (tmp) {
      const obj2 = { dismissAction: ContentDismissActionType.INDIRECT_ACTION };
      const result = DismissibleContentUtils.markSnowflakeBoundDismissibleContentAsDismissed(
        dismissible_content.DismissibleContent.GIFTING_PROMOTION_REMINDER,
        stateFromStores,
        obj2,
      );
    }
  }, items2);
  if (isEligibleForGiftingPostPurchaseStep) {
    const obj5 = { planId: null, selectedRewardSkuIds: null, prePurchaseGiftingBadgeProgress: null, quantity: 1 };
    const tmpResult = tmp(13836);
    obj5.planId = selectedGiftingPromotionReward(2179).getPlanIdForPremiumType(premiumType, planInterval);
    obj5.selectedRewardSkuIds = memo;
    obj5.prePurchaseGiftingBadgeProgress = prePurchaseGiftingBadgeProgress;
    return closure_7(tmpResult, obj5);
  } else {
    if (null == recipientUser) {
      const obj6 = { giftCodeRecord };
      let tmp17 = closure_7(tmp(13850), obj6);
      let tmp16 = closure_7;
    } else {
      tmp16 = closure_7;
      tmp17 = closure_7(tmp(13851), {});
    }
    if (null != getOrFetchPurchase) {
      const obj7 = { purchase: getOrFetchPurchase };
      let tmp16Result = tmp16(tmp(13852), obj7);
    } else if (null == recipientUser) {
      const obj8 = { giftCodeRecord };
      tmp16Result = tmp16(selectedGiftingPromotionReward(13850).PremiumGiftSuccessActions, obj8);
    } else {
      tmp16Result = tmp16(selectedGiftingPromotionReward(13851).PremiumGiftDMSuccessActions, {});
    }
    const obj9 = { children: null };
    const obj10 = { style: tmp3.bodyContainer, children: tmp17 };
    const items3 = [tmp16(View, obj10)];
    const obj11 = { style: tmp3.actionContainer, children: tmp16Result };
    items3[1] = tmp16(View, obj11);
    obj9.children = items3;
    return closure_9(closure_8, obj9);
  }
  const tmp4Result3 = selectedGiftingPromotionReward(504);
}
