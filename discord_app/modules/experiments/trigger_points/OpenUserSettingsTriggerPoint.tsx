// === Module 20015: OpenUserSettingsTriggerPoint ===

// Module 20015 (OpenUserSettingsTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5725 */;
import Helpers from "Helpers" /* 10379 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.OPEN_USER_SETTINGS, { location: "open user settings" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/OpenUserSettingsTriggerPoint.tsx");

export const OpenUserSettingsTriggerPoint = commonTriggerPointConfiguration;