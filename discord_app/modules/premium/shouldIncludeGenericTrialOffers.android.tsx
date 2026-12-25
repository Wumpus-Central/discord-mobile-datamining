// === Module 15669: shouldIncludeGenericTrialOffers ===

// Module 15669 (shouldIncludeGenericTrialOffers)
import GenericUserOffersAndroidExperiment from "GenericUserOffersAndroidExperiment" /* 8804 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/shouldIncludeGenericTrialOffers.android.tsx");

export function shouldIncludeGenericTrialOffers() {
  return GenericUserOffersAndroidExperiment.isGenericOffersAndroidEnabled("shouldIncludeGenericTrialOffers.android");
}