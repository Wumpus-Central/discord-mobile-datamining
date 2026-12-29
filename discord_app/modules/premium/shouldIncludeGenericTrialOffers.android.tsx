// === Module 15728: shouldIncludeGenericTrialOffers ===

// Module 15728 (shouldIncludeGenericTrialOffers)
import GenericUserOffersAndroidExperiment from "GenericUserOffersAndroidExperiment" /* 8805 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/shouldIncludeGenericTrialOffers.android.tsx");

export function shouldIncludeGenericTrialOffers() {
  return GenericUserOffersAndroidExperiment.isGenericOffersAndroidEnabled("shouldIncludeGenericTrialOffers.android");
}