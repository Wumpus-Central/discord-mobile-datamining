// === Module 12380: useGameOrganizationGame ===

// Module 12380 (useGameOrganizationGame)
import GameOrganizationGameStore from "GameOrganizationGameStore" /* 11951 */;

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/useGameOrganizationGame.tsx");

export default function useGameOrganizationGame(arg0) {
  _require = arg0;
  items = [GameOrganizationGameStore];
  const items1 = [arg0];
  return require("initialize").useStateFromStores(items, () => GameOrganizationGameStore.getGame(closure_0), items1);
};