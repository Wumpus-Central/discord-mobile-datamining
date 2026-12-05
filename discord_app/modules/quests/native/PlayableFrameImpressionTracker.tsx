// discord_app/modules/quests/native/PlayableFrameImpressionTracker.tsx
import noop from "../../../../_runtime/metro/00019__.js";
import PlayableStore from "PlayableStore.tsx";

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
  const stateFromStores = frameId(504).useStateFromStores(
    items,
    () => PlayableStore.getPlayableForFrame(frameId),
    items1,
  );
  let tmp4 = null;
  if (null != stateFromStores) {
    const obj2 = {
      adContentId: stateFromStores.id,
      adCreativeType: tmp(6058).AdCreativeType.PLAYABLE,
      questContent: tmp(6054).QuestContent.PLAYABLE_SHEET_MOBILE,
      sourceQuestContent: tmp(6054).QuestContent.QUEST_BAR_MOBILE,
      overrideVisibility: visible,
      children() {
        return dependencyMap;
      },
    };
    tmp4 = jsx(tmp(14454).QuestContentImpressionTrackerNative, {
      adContentId: stateFromStores.id,
      adCreativeType: tmp(6058).AdCreativeType.PLAYABLE,
      questContent: tmp(6054).QuestContent.PLAYABLE_SHEET_MOBILE,
      sourceQuestContent: tmp(6054).QuestContent.QUEST_BAR_MOBILE,
      overrideVisibility: visible,
      children() {
        return dependencyMap;
      },
    });
  }
  return tmp4;
}
