// === Module 13969: GiftingPostPurchaseModalExperiment ===

// Module 13969 (GiftingPostPurchaseModalExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-11-gifting-post-purchase-modal", kind: "user", defaultConfig: { enabled: false }, variations: null };
const obj2 = { 1: null };
obj2[1] = { enabled: true };
obj.variations = obj2;
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/premium/gifting/experiments/GiftingPostPurchaseModalExperiment.tsx");

export const GiftingPostPurchaseModalExperiment = apexExperiment;