// discord_app/modules/premium/shouldIncludeGenericTrialOffers.android.tsx
import GenericUserOffersAndroidExperiment from "experiments/GenericUserOffersAndroidExperiment.tsx";
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/premium/shouldIncludeGenericTrialOffers.android.tsx");

export function shouldIncludeGenericTrialOffers() {
  return GenericUserOffersAndroidExperiment.isGenericOffersAndroidEnabled("shouldIncludeGenericTrialOffers.android");
}
