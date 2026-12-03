// discord_app/modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx
import asyncRequireImpl from "../../../../_runtime/02122_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  ActionSheetActionCreatorsDefault.openLazy(
    asyncRequireImpl(16939, dependencyMap.paths),
    "QuestOrbMultiplierPerkInfoActionSheet",
    { multiplier, orbMultiplierEligibility },
  );
}
