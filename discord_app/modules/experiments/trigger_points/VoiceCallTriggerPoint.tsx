// === Module 20096: VoiceCallTriggerPoint ===

// Module 20096 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5606 */;
import Helpers from "Helpers" /* 10231 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 14747 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19193 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20097 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20098 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20099 */;
import size from "module_2" /* 2 */;

const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, ExperimentConstants.CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;