// === Module 20709: VoiceCallTriggerPoint ===

// Module 20709 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5824 */;
import Helpers from "Helpers" /* 10508 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 15314 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19777 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20710 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20711 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20712 */;
import size from "module_2" /* 2 */;

const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, ExperimentConstants.CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;