// === Module 19882: VoiceCallTriggerPoint ===

// Module 19882 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5569 */;
import Helpers from "Helpers" /* 10103 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 14579 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 18987 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 19883 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 19884 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 19885 */;
import size from "module_2" /* 2 */;

const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, ExperimentConstants.CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;