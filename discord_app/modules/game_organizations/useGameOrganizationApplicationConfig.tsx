// === Module 12341: useGameOrganizationApplicationConfig ===

// Module 12341 (useGameOrganizationApplicationConfig)
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 11570 */;

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/useGameOrganizationApplicationConfig.tsx");

export default function useGameOrganizationApplicationConfig(id) {
  _require = id;
  items = [GameOrganizationApplicationConfigStore];
  const items1 = [id];
  return require("initialize").useStateFromStores(items, () => GameOrganizationApplicationConfigStore.getConfig(closure_0), items1);
};