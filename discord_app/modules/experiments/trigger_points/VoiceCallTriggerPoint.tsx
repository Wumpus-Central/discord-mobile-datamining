// === Module 20160: VoiceCallTriggerPoint ===

// Module 20160 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5610 */;
import Helpers from "Helpers" /* 10244 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 14800 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19252 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20161 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20162 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20163 */;
import size from "module_2" /* 2 */;

const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, ExperimentConstants.CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;