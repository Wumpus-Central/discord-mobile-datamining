// === Module 18546: MobileShopSearchExperiment ===

// Module 18546 (MobileShopSearchExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

let closure_0 = ApexExperiment.createApexExperiment({ name: "2026-12-mobile-shop-search", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } });
const result = size.fileFinishedImporting("modules/collectibles/experiments/MobileShopSearchExperiment.tsx");

export function useIsMobileShopSearchEnabled(collectibles_shop_header, autoTrackExposure) {
  return closure_0.useConfig({ location: collectibles_shop_header }, autoTrackExposure).enabled;
}