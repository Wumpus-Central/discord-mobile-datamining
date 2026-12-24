// === Module 16103: DiscordLabsDefinitions ===

// Module 16103 (DiscordLabsDefinitions)
import TestLabs from "TestLabs" /* 16104 */;
import LabsFeedbackPrompts from "LabsFeedbackPrompts" /* 16107 */;
import UserStore from "UserStore" /* 1392 */;

require = fn;
let TEST_LABS = fn(16104).TEST_LABS;
const set = new Set(TEST_LABS.map((labId) => labId.labId));
const TEST_LABS1 = fn(16104).TEST_LABS;
const set1 = new Set(TEST_LABS1.map((labId) => labId.labId));
const size = fn(2);
const result = size.fileFinishedImporting("modules/discord_labs/DiscordLabsDefinitions.tsx");

export const LAB_DEFINITIONS = fn(16104).TEST_LABS;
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
export function getLabFeedbackPrompt(arg0) {
  closure_0 = arg0;
  const TEST_LABS = TestLabs.TEST_LABS;
  const found = TEST_LABS.find((labId) => labId.labId === closure_0);
  let feedbackPrompt;
  if (found != null) {
    feedbackPrompt = found.feedbackPrompt;
  }
  if (feedbackPrompt == null) {
    feedbackPrompt = LabsFeedbackPrompts.GENERIC_FEEDBACK_PROMPT;
  }
  return feedbackPrompt;
}