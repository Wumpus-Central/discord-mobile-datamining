// === Module 8583: useSubscriptionParentalConsentEnabled ===

// Module 8583 (useSubscriptionParentalConsentEnabled)
import SubscriptionParentalConsentExperimentDefault from "SubscriptionParentalConsentExperiment" /* 8584 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useSubscriptionParentalConsentEnabled.tsx");

export default function useSubscriptionParentalConsentEnabled() {
  return SubscriptionParentalConsentExperimentDefault.useConfig({ location: "family_center_spending_limit" }).enabled;
};