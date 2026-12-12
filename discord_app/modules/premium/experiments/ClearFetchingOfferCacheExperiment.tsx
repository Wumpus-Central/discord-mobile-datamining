// === Module 15309: ClearFetchingOfferCacheExperiment ===

// Module 15309 (ClearFetchingOfferCacheExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

const apexExperiment = ApexExperiment.createApexExperiment({ kind: "user", name: "2026-12-clear-fetching-offer-cache", defaultConfig: false, variations: { 0: false, 1: true } });
const result = size.fileFinishedImporting("modules/premium/experiments/ClearFetchingOfferCacheExperiment.tsx");

export default apexExperiment;