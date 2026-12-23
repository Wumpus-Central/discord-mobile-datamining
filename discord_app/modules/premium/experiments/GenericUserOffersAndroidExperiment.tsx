// === Module 8802: GenericUserOffersAndroidExperiment ===

// Module 8802 (GenericUserOffersAndroidExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

const apexExperiment = ApexExperiment.createApexExperiment({ kind: "user", name: "2026-11-generic-user-offers-android", defaultConfig: { enabled: true }, variations: { 0: { enabled: false }, 1: { enabled: true } } });
const result = size.fileFinishedImporting("modules/premium/experiments/GenericUserOffersAndroidExperiment.tsx");

export default apexExperiment;
export function isGenericOffersAndroidEnabled(PaymentGatewayOfferNames) {
  return apexExperiment.getConfig({ location: PaymentGatewayOfferNames }).enabled;
}