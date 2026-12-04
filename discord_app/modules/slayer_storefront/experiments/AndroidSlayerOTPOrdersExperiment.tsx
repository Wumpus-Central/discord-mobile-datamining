// === Module 10398: AndroidSlayerOTPOrdersExperiment ===

// Module 10398 (AndroidSlayerOTPOrdersExperiment)
import BillingPlatformUtils from "BillingPlatformUtils" /* 2190 */;
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-11-android-slayer-storefront-otp-orders", kind: "user", defaultConfig: { enabled: false }, variations: null };
const obj2 = { 1: null };
obj2[1] = { enabled: true };
obj.variations = obj2;
let closure_2 = ApexExperiment.createApexExperiment(obj);
let result = size.fileFinishedImporting("modules/slayer_storefront/experiments/AndroidSlayerOTPOrdersExperiment.tsx");

export function useIsAndroidSlayerOTPOrdersEnabled(SocialLayerStorefrontGiftModal) {
  const result = BillingPlatformUtils.isGooglePlayBillingSupported();
  return result;
}