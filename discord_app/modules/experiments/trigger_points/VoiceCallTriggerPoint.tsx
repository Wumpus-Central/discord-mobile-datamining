// === Module 20321: VoiceCallTriggerPoint ===

// Module 20321 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5635 */;
import Helpers from "Helpers" /* 10169 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 14681 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19424 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20322 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20323 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20324 */;
import size from "module_2" /* 2 */;

const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, ExperimentConstants.CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;