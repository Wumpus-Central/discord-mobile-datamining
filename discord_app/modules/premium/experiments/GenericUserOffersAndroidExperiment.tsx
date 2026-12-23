// discord_app/modules/premium/experiments/GenericUserOffersAndroidExperiment.tsx
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const apexExperiment = ApexExperiment.createApexExperiment({
  kind: "user",
  name: "2026-11-generic-user-offers-android",
  defaultConfig: { enabled: true },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
const result = size.fileFinishedImporting("modules/premium/experiments/GenericUserOffersAndroidExperiment.tsx");

export default apexExperiment;
export function isGenericOffersAndroidEnabled(PaymentGatewayOfferNames) {
  return apexExperiment.getConfig({ location: PaymentGatewayOfferNames }).enabled;
}
