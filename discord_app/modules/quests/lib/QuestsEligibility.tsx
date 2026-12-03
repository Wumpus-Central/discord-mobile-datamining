// === Module 9615: QuestsEligibility ===

// Module 9615 (QuestsEligibility)
import MetaQuestUtils from "MetaQuestUtils" /* 1629 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/lib/QuestsEligibility.tsx");

export function getIsEligibleForQuests() {
  return !MetaQuestUtils.isMetaQuest();
}