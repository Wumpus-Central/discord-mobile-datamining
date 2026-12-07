// === Module 19708: PlayableFrameImpressionTracker ===

// Module 19708 (PlayableFrameImpressionTracker)
import noop from "module_19" /* 19 */;
import PlayableStore from "PlayableStore" /* 17108 */;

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
      adCreativeType: tmp(6059).AdCreativeType.PLAYABLE,
      questContent: tmp(6055).QuestContent.PLAYABLE_SHEET_MOBILE,
      sourceQuestContent: tmp(6055).QuestContent.QUEST_BAR_MOBILE,
      overrideVisibility: visible,
      children() {
          return dependencyMap;
        }
    };
    tmp4 = jsx(tmp(14498).QuestContentImpressionTrackerNative, {
      adContentId: stateFromStores.id,
      adCreativeType: tmp(6059).AdCreativeType.PLAYABLE,
      questContent: tmp(6055).QuestContent.PLAYABLE_SHEET_MOBILE,
      sourceQuestContent: tmp(6055).QuestContent.QUEST_BAR_MOBILE,
      overrideVisibility: visible,
      children() {
          return dependencyMap;
        }
    });
  }
  return tmp4;
};