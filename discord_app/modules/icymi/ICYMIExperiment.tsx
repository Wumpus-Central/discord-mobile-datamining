// === Module 8927: ICYMIExperiment ===

// Module 8927 (ICYMIExperiment)
import WaterwheelsDiscoverExperiment from "WaterwheelsDiscoverExperiment" /* 8919 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1248 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import UserStore from "UserStore" /* 1389 */;

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/icymi/ICYMIExperiment.tsx");

export function useICYMIEnabled(TabsNavigator) {
  _require = TabsNavigator;
  items = [ApexExperimentStore, AuthenticationStore, UserStore];
  const items1 = [TabsNavigator];
  return require("initialize").useStateFromStores(items, () => WaterwheelsDiscoverExperiment.getWaterwheelsDiscoverEnabled(closure_0), items1);
}
export function getICYMIEnabled(ICYMIManager) {
  return WaterwheelsDiscoverExperiment.getWaterwheelsDiscoverEnabled(ICYMIManager);
}
export function isLegacyICYMIAccessEnabled() {
  return false;
}
export function icymiEnabled(customScores) {
  return WaterwheelsDiscoverExperiment.getWaterwheelsDiscoverEnabled(customScores);
}