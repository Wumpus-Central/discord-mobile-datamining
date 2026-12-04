// === Module 17079: QuestBarRenderedTriggerPoint ===

// Module 17079 (QuestBarRenderedTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5635 */;
import Helpers from "Helpers" /* 10169 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.QUEST_BAR_RENDERED, { location: "quest bar rendered" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/QuestBarRenderedTriggerPoint.tsx");

export const QuestBarRenderedTriggerPoint = commonTriggerPointConfiguration;