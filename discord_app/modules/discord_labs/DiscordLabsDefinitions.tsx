// === Module 15912: DiscordLabsDefinitions ===

// Module 15912 (DiscordLabsDefinitions)
import UserStore from "UserStore" /* 1391 */;

const TEST_LABS = fn(15913).TEST_LABS;
const set = new Set(TEST_LABS.map((labId) => labId.labId));
const TEST_LABS1 = fn(15913).TEST_LABS;
const set1 = new Set(TEST_LABS1.map((labId) => labId.labId));
const size = fn(2);
const result = size.fileFinishedImporting("modules/discord_labs/DiscordLabsDefinitions.tsx");

export const LAB_DEFINITIONS = fn(15913).TEST_LABS;
export function isDefinedLab(arg0) {
  let hasItem1 = set.has(arg0);
  if (hasItem1) {
    const hasItem = set1.has(arg0);
    let tmp4 = !hasItem;
    if (hasItem) {
      const currentUser = UserStore.getCurrentUser();
      let flag;
      if (currentUser != null) {
        flag = currentUser.isStaff();
      }
      if (flag == null) {
        flag = false;
      }
      tmp4 = flag;
    }
    hasItem1 = tmp4;
  }
  return hasItem1;
}
export const RETIRED_LAB_IDS = new Set();