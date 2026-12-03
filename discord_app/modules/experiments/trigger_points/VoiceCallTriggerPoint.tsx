// === Module 20252: VoiceCallTriggerPoint ===

// Module 20252 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5571 */;
import Helpers from "Helpers" /* 10103 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 14614 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19356 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20253 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20254 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20255 */;
import size from "module_2" /* 2 */;

const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, ExperimentConstants.CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;