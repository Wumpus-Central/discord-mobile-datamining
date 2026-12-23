// === Module 8578: useSubscriptionParentalConsentEnabled ===

// Module 8578 (useSubscriptionParentalConsentEnabled)
import SubscriptionParentalConsentExperimentDefault from "SubscriptionParentalConsentExperiment" /* 8579 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useSubscriptionParentalConsentEnabled.tsx");

export default function useSubscriptionParentalConsentEnabled() {
  return SubscriptionParentalConsentExperimentDefault.useConfig({ location: "family_center_spending_limit" }).enabled;
};