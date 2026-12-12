// discord_app/modules/parent_tools/SubscriptionParentalConsentExperiment.tsx
import ApexExperiment from "../experiments/apex/index.tsx";
import size from "../../../_runtime/metro/00002__.js";

const apexExperiment = ApexExperiment.createApexExperiment({
  kind: "user",
  name: "2026-12-family-center-subscription-parental-consent",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
const result = size.fileFinishedImporting("modules/parent_tools/SubscriptionParentalConsentExperiment.tsx");

export default apexExperiment;
