// === Module 20919: SystemRulesUtils ===

// Module 20919 (SystemRulesUtils)
import size from "module_2" /* 2 */;

const set = new Set(["1030554520465440818", "1582570202103681206"]);
const result = size.fileFinishedImporting("modules/guild_automod/SystemRulesUtils.tsx");

export function isDefaultRuleId(id) {
  let hasItem = null != id;
  if (hasItem) {
    hasItem = set.has(id);
  }
  return hasItem;
}