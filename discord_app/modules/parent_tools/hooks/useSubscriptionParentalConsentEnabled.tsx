// === Module 8483: useSubscriptionParentalConsentEnabled ===

// Module 8483 (useSubscriptionParentalConsentEnabled)
import SubscriptionParentalConsentExperimentDefault from "SubscriptionParentalConsentExperiment" /* 8484 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useSubscriptionParentalConsentEnabled.tsx");

export default function useSubscriptionParentalConsentEnabled() {
  return SubscriptionParentalConsentExperimentDefault.useConfig({ location: "family_center_spending_limit" }).enabled;
};