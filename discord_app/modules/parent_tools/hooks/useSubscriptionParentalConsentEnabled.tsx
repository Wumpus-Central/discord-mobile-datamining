// === Module 8480: useSubscriptionParentalConsentEnabled ===

// Module 8480 (useSubscriptionParentalConsentEnabled)
import SubscriptionParentalConsentExperimentDefault from "SubscriptionParentalConsentExperiment" /* 8481 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useSubscriptionParentalConsentEnabled.tsx");

export default function useSubscriptionParentalConsentEnabled() {
  return SubscriptionParentalConsentExperimentDefault.useConfig({ location: "family_center_spending_limit" }).enabled;
};