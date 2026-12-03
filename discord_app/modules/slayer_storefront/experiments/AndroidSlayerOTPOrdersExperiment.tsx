// discord_app/modules/slayer_storefront/experiments/AndroidSlayerOTPOrdersExperiment.tsx
import BillingPlatformUtils from "../../device/BillingPlatformUtils.tsx";
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const obj = {
  name: "2026-11-android-slayer-storefront-otp-orders",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: null,
};
const obj2 = { 1: null };
obj2[1] = { enabled: true };
obj.variations = obj2;
let closure_2 = ApexExperiment.createApexExperiment(obj);
let result = size.fileFinishedImporting("modules/slayer_storefront/experiments/AndroidSlayerOTPOrdersExperiment.tsx");

export function useIsAndroidSlayerOTPOrdersEnabled(SocialLayerStorefrontGiftModal) {
  const result = BillingPlatformUtils.isGooglePlayBillingSupported();
  return result;
}
