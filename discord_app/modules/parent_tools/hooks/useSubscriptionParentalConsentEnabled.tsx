// discord_app/modules/parent_tools/hooks/useSubscriptionParentalConsentEnabled.tsx
import SubscriptionParentalConsentExperimentDefault from "../SubscriptionParentalConsentExperiment.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useSubscriptionParentalConsentEnabled.tsx");

export default function useSubscriptionParentalConsentEnabled() {
  return SubscriptionParentalConsentExperimentDefault.useConfig({ location: "family_center_spending_limit" }).enabled;
}
