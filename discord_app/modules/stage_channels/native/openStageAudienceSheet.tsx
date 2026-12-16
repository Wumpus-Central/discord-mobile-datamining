// === Module 20389: openStageAudienceSheet ===

// Module 20389 (openStageAudienceSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6147 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14520, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, { channelId });
};