// === Module 9779: useHasNewAdContent ===

// Module 9779 (useHasNewAdContent)
import DurationsDefault from "Durations" /* 1088 */;
import AdCreativeType from "AdCreativeType" /* 6183 */;
import _slicedToArray from "module_32" /* 32 */;
import AdContentSeenStore from "AdContentSeenStore" /* 9780 */;
import QuestStore from "QuestStore" /* 9781 */;

require = fn;
const DAY = DurationsDefault.Millis.DAY;
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/hooks/useHasNewAdContent.tsx");

export default function useHasNewAdContent() {
  items = [QuestStore];
  stateFromStoresArray = stateFromStoresArray(504).useStateFromStoresArray(items, () => {
    quests = quests.quests;
    const found = Array.from(quests.values()).filter((item) => !stateFromStoresArray(closure_1_1[5]).isQuestExpired(item));
    return found.map((id) => id.id);
  }, []);
  const obj = stateFromStoresArray(504);
  const tmp = stateFromStoresArray;
  const items1 = [AdContentSeenStore];
  const items2 = [stateFromStoresArray];
  const stateFromStores = stateFromStoresArray(504).useStateFromStores(items1, () => {
    for (const item10005 of stateFromStoresArray) {
      if (AdContentSeenStore.hasSeen(AdCreativeType.AdCreativeType.QUEST, item10005)) {
        continue;
      } else {
        obj.return();
        let flag = true;
        return true;
      }
    }
    return false;
  }, items2);
  const obj2 = stateFromStoresArray(504);
  let prop = null;
  if (stateFromStores) {
    prop = tmp(5146).DismissibleContent.QUEST_HOME_NEW_QUEST_BADGE;
  }
  const tmp6 = _slicedToArray(stateFromStoresArray(9799).useSelectedTimeRecurringDismissibleContent(prop, { cooldownDurationMs: DAY }, undefined, true), 2);
  return { showBadge: null != tmp6[0], dismissBadge: tmp6[1] };
};