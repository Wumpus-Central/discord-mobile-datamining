// === Module 12489: useGameOrganizationApplicationConfig ===

// Module 12489 (useGameOrganizationApplicationConfig)
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 11670 */;

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/useGameOrganizationApplicationConfig.tsx");

export default function useGameOrganizationApplicationConfig(officialApplicationId) {
  _require = officialApplicationId;
  items = [GameOrganizationApplicationConfigStore];
  const items1 = [officialApplicationId];
  return require("initialize").useStateFromStores(items, () => GameOrganizationApplicationConfigStore.getConfig(closure_0), items1);
};