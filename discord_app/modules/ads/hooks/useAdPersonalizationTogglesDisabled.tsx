// === Module 18573: useAdPersonalizationTogglesDisabled ===

// Module 18573 (useAdPersonalizationTogglesDisabled)
import initialize from "initialize" /* 504 */;
import AdPersonalizationStore from "AdPersonalizationStore" /* 16074 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/ads/hooks/useAdPersonalizationTogglesDisabled.tsx");

export function useAdPersonalizationFirstPartyLocked() {
  items = [AdPersonalizationStore];
  return initialize.useStateFromStores(items, () => firstPartyLocked.isFirstPartyLocked());
}
export function useAdPersonalizationThirdPartyLocked() {
  items = [AdPersonalizationStore];
  return initialize.useStateFromStores(items, () => thirdPartyLocked.isThirdPartyLocked());
}