// === Module 10072: RedeemedDiscountFromApiExperiment ===

// Module 10072 (RedeemedDiscountFromApiExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

const apexExperiment = ApexExperiment.createApexExperiment({ kind: "user", name: "2026-11-redeemed-discount-from-api", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } });
const result = size.fileFinishedImporting("modules/premium/experiments/RedeemedDiscountFromApiExperiment.tsx");

export default apexExperiment;