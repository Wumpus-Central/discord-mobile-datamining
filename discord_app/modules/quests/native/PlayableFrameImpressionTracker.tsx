// === Module 19776: PlayableFrameImpressionTracker ===

// Module 19776 (PlayableFrameImpressionTracker)
import noop from "module_19" /* 19 */;
import PlayableStore from "PlayableStore" /* 17133 */;

const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/PlayableFrameImpressionTracker.tsx");

export default function PlayableFrameImpressionTracker(frameId) {
  frameId = frameId.frameId;
  ({ children: dependencyMap, visible } = frameId);
  if (visible === undefined) {
    visible = true;
  }
  items = [PlayableStore];
  const items1 = [frameId];
  const stateFromStores = frameId(504).useStateFromStores(items, () => PlayableStore.getPlayableForFrame(frameId), items1);
  let tmp4 = null;
  if (null != stateFromStores) {
    const obj2 = {
      adContentId: stateFromStores.id,
      adCreativeType: tmp(6076).AdCreativeType.PLAYABLE,
      questContent: tmp(6072).QuestContent.PLAYABLE_SHEET_MOBILE,
      sourceQuestContent: tmp(6072).QuestContent.QUEST_BAR_MOBILE,
      overrideVisibility: visible,
      children() {
          return dependencyMap;
        }
    };
    tmp4 = jsx(tmp(14531).QuestContentImpressionTrackerNative, {
      adContentId: stateFromStores.id,
      adCreativeType: tmp(6076).AdCreativeType.PLAYABLE,
      questContent: tmp(6072).QuestContent.PLAYABLE_SHEET_MOBILE,
      sourceQuestContent: tmp(6072).QuestContent.QUEST_BAR_MOBILE,
      overrideVisibility: visible,
      children() {
          return dependencyMap;
        }
    });
  }
  return tmp4;
};