// === Module 20776: VoiceCallTriggerPoint ===

// Module 20776 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5825 */;
import Helpers from "Helpers" /* 10509 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 15492 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19880 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20777 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20778 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20779 */;
import size from "module_2" /* 2 */;

const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, ExperimentConstants.CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;