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
const ContentDismissActionType = fn(5064).ContentDismissActionType;
const jsxProd = fn(21);
({ jsx: metroImportDefault, Fragment: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5218);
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
  const nativeGiftContext = selectedGiftingPromotionReward(10319).useNativeGiftContext();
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
  let obj = selectedGiftingPromotionReward(10319);
  let obj2 = stateFromStores;
  const obj4 = {
    location: "PremiumGiftSuccess",
    isDMGift: null != recipientUserId,
    planId: null,
    selectedRewardSkuIds: null,
    prePurchaseGiftingBadgeProgress: null,
    quantity: 1,
    hasOrbsReward: null,
  };
  const obj3 = selectedGiftingPromotionReward(13771);
  obj4.planId = selectedGiftingPromotionReward(2178).getPlanIdForPremiumType(premiumType, planInterval);
  obj4.selectedRewardSkuIds = memo;
  obj4.prePurchaseGiftingBadgeProgress = prePurchaseGiftingBadgeProgress;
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
  const giftingPostPurchaseState = obj3.useGiftingPostPurchaseState(obj4);
  const tmp10 = useGiftingPromotionConfigDefault();
  importDefault = tmp10;
  const tmp11 = useShouldShowGiftingPromotionDecoDefault();
  dependencyMap = tmp11;
  const obj5 = selectedGiftingPromotionReward(2178);
  const getOrFetchPurchase = selectedGiftingPromotionReward(10336).useGetOrFetchPurchase(
    selectedGiftingPromotionReward,
    false,
  );
  const tmp4Result = selectedGiftingPromotionReward(10336);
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
  if (null != giftingPostPurchaseState) {
    const obj6 = { state: giftingPostPurchaseState };
    return closure_7(tmp(13774), obj6);
  } else {
    if (null == recipientUser) {
      const obj7 = { giftCodeRecord };
      let tmp16 = closure_7(tmp(13787), obj7);
      let tmp17 = closure_7;
    } else {
      tmp16 = closure_7(tmp(13788), {});
      tmp17 = closure_7;
    }
    if (null != getOrFetchPurchase) {
      const obj8 = { purchase: getOrFetchPurchase };
      let tmp17Result = tmp17(tmp(13789), obj8);
    } else if (null == recipientUser) {
      const obj9 = { giftCodeRecord };
      tmp17Result = tmp17(selectedGiftingPromotionReward(13787).PremiumGiftSuccessActions, obj9);
    } else {
      tmp17Result = tmp17(selectedGiftingPromotionReward(13788).PremiumGiftDMSuccessActions, {});
    }
    const obj10 = { children: null };
    const obj11 = { style: tmp3.bodyContainer, children: tmp16 };
    const items3 = [tmp17(View, obj11)];
    const obj12 = { style: tmp3.actionContainer, children: tmp17Result };
    items3[1] = tmp17(View, obj12);
    obj10.children = items3;
    return closure_9(closure_8, obj10);
  }
  const tmp4Result2 = selectedGiftingPromotionReward(504);
}
