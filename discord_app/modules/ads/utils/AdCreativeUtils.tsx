// === Module 17243: AdCreativeUtils ===

// Module 17243 (AdCreativeUtils)
import AdCreativeType from "AdCreativeType" /* 6113 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/ads/utils/AdCreativeUtils.tsx");

export function getCreativeAnalyticsParams(creative) {
  const type = creative.type;
  if (AdCreativeType.AdCreativeType.QUEST === type) {
    const obj2 = { adCreativeType: AdCreativeType.AdCreativeType.QUEST, adCreativeId: creative.quest.id };
    return obj2;
  } else if (AdCreativeType.AdCreativeType.BOUNTY === type) {
    const obj3 = { adCreativeType: AdCreativeType.AdCreativeType.BOUNTY, adCreativeId: creative.bounty.id };
    return obj3;
  } else if (AdCreativeType.AdCreativeType.PLAYABLE === type) {
    const obj = { adCreativeType: AdCreativeType.AdCreativeType.PLAYABLE, adCreativeId: creative.playable.id };
    return obj;
  }
}
export function getQuestDockQuest(type) {
  let quest = null;
  if (type.type === AdCreativeType.AdCreativeType.QUEST) {
    quest = type.quest;
  }
  return quest;
}
export function getQuestDockAdCreativeId(questDockCreative) {
  const type = questDockCreative.type;
  if (AdCreativeType.AdCreativeType.QUEST === type) {
    return questDockCreative.quest.id;
  } else if (AdCreativeType.AdCreativeType.BOUNTY === type) {
    return questDockCreative.bounty.id;
  } else if (AdCreativeType.AdCreativeType.PLAYABLE === type) {
    return questDockCreative.playable.id;
  } else if (AdCreativeType.AdCreativeType.NO_FILL === type) {
    return null;
  }
}