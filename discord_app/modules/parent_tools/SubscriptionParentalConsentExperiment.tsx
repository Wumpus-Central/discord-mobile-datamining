// === Module 8494: SubscriptionParentalConsentExperiment ===

// Module 8494 (SubscriptionParentalConsentExperiment)
import ApexExperiment from "ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

const apexExperiment = ApexExperiment.createApexExperiment({ kind: "user", name: "2026-12-family-center-subscription-parental-consent", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } });
const result = size.fileFinishedImporting("modules/parent_tools/SubscriptionParentalConsentExperiment.tsx");

export default apexExperiment;