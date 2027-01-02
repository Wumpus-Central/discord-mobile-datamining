// === Module 20789: VoiceCallTriggerPoint ===

// Module 20789 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5825 */;
import Helpers from "Helpers" /* 10510 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 15496 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19892 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20790 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20791 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20792 */;
import size from "module_2" /* 2 */;

const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, ExperimentConstants.CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;