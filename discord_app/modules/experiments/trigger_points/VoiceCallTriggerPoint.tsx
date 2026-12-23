// === Module 20690: VoiceCallTriggerPoint ===

// Module 20690 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5822 */;
import Helpers from "Helpers" /* 10503 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 15301 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19760 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20691 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20692 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20693 */;
import size from "module_2" /* 2 */;

const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, ExperimentConstants.CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;