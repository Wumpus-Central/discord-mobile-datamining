// === Module 20468: VoiceCallTriggerPoint ===

// Module 20468 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5725 */;
import Helpers from "Helpers" /* 10379 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 14983 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19544 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20469 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20470 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20471 */;
import size from "module_2" /* 2 */;

const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, ExperimentConstants.CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;