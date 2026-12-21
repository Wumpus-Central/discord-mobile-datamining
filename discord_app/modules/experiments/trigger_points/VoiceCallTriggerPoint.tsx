// === Module 20571: VoiceCallTriggerPoint ===

// Module 20571 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5726 */;
import Helpers from "Helpers" /* 10388 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 15185 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19647 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20572 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20573 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20574 */;
import size from "module_2" /* 2 */;

const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, ExperimentConstants.CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;