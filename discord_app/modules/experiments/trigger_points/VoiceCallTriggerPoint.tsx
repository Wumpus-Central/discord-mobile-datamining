// === Module 20606: VoiceCallTriggerPoint ===

// Module 20606 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5754 */;
import Helpers from "Helpers" /* 10415 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 15068 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19682 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20607 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20608 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20609 */;
import size from "module_2" /* 2 */;

const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, ExperimentConstants.CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;