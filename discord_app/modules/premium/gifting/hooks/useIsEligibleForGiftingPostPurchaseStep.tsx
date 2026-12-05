// discord_app/modules/premium/gifting/hooks/useIsEligibleForGiftingPostPurchaseStep.tsx
import GiftingPostPurchaseModalExperiment2 from "../experiments/GiftingPostPurchaseModalExperiment.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/premium/gifting/hooks/useIsEligibleForGiftingPostPurchaseStep.tsx");

export function useIsEligibleForGiftingPostPurchaseStep(location) {
  let flag = location.trackExposure;
  if (flag === undefined) {
    flag = true;
  }
  ({ isDMGift, hasOrbsReward } = location);
  if (hasOrbsReward === undefined) {
    hasOrbsReward = false;
  }
  let flag2 = location.isRecurringGift;
  if (flag2 === undefined) {
    flag2 = false;
  }
  if (isDMGift) {
    isDMGift = !hasOrbsReward;
  }
  if (isDMGift) {
    isDMGift = !flag2;
  }
  const GiftingPostPurchaseModalExperiment = GiftingPostPurchaseModalExperiment2.GiftingPostPurchaseModalExperiment;
  if (flag) {
    flag = isDMGift;
  }
  return (
    GiftingPostPurchaseModalExperiment.useConfig({ location: location.location }, { autoTrackExposure: flag })
      .enabled && isDMGift
  );
}
