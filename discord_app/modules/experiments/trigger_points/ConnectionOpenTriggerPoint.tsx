// === Module 16280: ConnectionOpenTriggerPoint ===

// Module 16280 (ConnectionOpenTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5825 */;
import Helpers from "Helpers" /* 10510 */;
import ContentInventoryExperiments from "ContentInventoryExperiments" /* 16281 */;
import size from "module_2" /* 2 */;

const items = [ContentInventoryExperiments.HotwheelsActivityFeedNvidiaExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, ExperimentConstants.CommonTriggerPoints.CONNECTION_OPEN, { location: "app open" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/ConnectionOpenTriggerPoint.tsx");

export const ConnectionOpenTriggerPoint = commonTriggerPointConfiguration;