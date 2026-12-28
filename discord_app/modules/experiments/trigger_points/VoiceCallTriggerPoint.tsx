// === Module 20715: VoiceCallTriggerPoint ===

// Module 20715 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5824 */;
import Helpers from "Helpers" /* 10509 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 15322 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19783 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20716 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20717 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20718 */;
import size from "module_2" /* 2 */;

const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, ExperimentConstants.CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;