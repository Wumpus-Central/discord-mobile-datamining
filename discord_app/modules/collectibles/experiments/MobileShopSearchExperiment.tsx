// === Module 18185: MobileShopSearchExperiment ===

// Module 18185 (MobileShopSearchExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

let closure_0 = ApexExperiment.createApexExperiment({ name: "2026-12-mobile-shop-search", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } });
const result = size.fileFinishedImporting("modules/collectibles/experiments/MobileShopSearchExperiment.tsx");

export function useIsMobileShopSearchEnabled(collectibles_shop_header, NO_EXPOSURE) {
  return closure_0.useConfig({ location: collectibles_shop_header }, NO_EXPOSURE).enabled;
}