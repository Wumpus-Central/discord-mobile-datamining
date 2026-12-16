// === Module 9804: QuestsEligibility ===

// Module 9804 (QuestsEligibility)
import MetaQuestUtils from "MetaQuestUtils" /* 1632 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/lib/QuestsEligibility.tsx");

export function getIsEligibleForQuests() {
  return !MetaQuestUtils.isMetaQuest();
}