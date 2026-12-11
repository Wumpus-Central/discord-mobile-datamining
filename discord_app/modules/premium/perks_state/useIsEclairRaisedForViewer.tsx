// === Module 10123: useIsEclairRaisedForViewer ===

// Module 10123 (useIsEclairRaisedForViewer)
import EclairExperiment2 from "EclairExperiment" /* 9979 */;
import UserStore from "UserStore" /* 1389 */;

require = fn;
const PremiumTypes = fn(1391).PremiumTypes;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/perks_state/useIsEclairRaisedForViewer.tsx");

export function useIsEclairRaisedForViewer(PremiumFeatureUpsell, showEclairUploadLimit) {
  showEclairUploadLimit = showEclairUploadLimit.showEclairUploadLimit;
  items = [UserStore];
  if (showEclairUploadLimit) {
    showEclairUploadLimit = !obj.useStateFromStores(items, () => {
      currentUser = currentUser.getCurrentUser();
      let premiumType;
      if (currentUser != null) {
        premiumType = currentUser.premiumType;
      }
      return premiumType === TIER_2.TIER_2;
    });
  }
  const EclairExperiment = EclairExperiment2.EclairExperiment;
  return showEclairUploadLimit;
}