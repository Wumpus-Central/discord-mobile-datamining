// === Module 16102: ConnectionOpenTriggerPoint ===

// Module 16102 (ConnectionOpenTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5822 */;
import Helpers from "Helpers" /* 10503 */;
import ContentInventoryExperiments from "ContentInventoryExperiments" /* 16103 */;
import size from "module_2" /* 2 */;

const items = [ContentInventoryExperiments.HotwheelsActivityFeedNvidiaExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, ExperimentConstants.CommonTriggerPoints.CONNECTION_OPEN, { location: "app open" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/ConnectionOpenTriggerPoint.tsx");

export const ConnectionOpenTriggerPoint = commonTriggerPointConfiguration;