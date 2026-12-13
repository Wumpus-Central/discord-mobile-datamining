// === Module 16985: useSubscriptionParentalConsentEnabled ===

// Module 16985 (useSubscriptionParentalConsentEnabled)
import SubscriptionParentalConsentExperimentDefault from "SubscriptionParentalConsentExperiment" /* 16986 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useSubscriptionParentalConsentEnabled.tsx");

export default function useSubscriptionParentalConsentEnabled() {
  return SubscriptionParentalConsentExperimentDefault.useConfig({ location: "family_center_spending_limit" }).enabled;
};