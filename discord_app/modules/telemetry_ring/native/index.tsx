// === Module 1246: TelemetryRingLifecycle ===

// Module 1246 (TelemetryRingLifecycle)
import telemetry_ring_TelemetryRingLifecycleDefault from "telemetry_ring/TelemetryRingLifecycle" /* 1247 */;
import ZoomedInTelemetryDefault from "ZoomedInTelemetry" /* 2127 */;
import ZoomedInAnalyticsExperiment from "ZoomedInAnalyticsExperiment" /* 2128 */;
import TelemetryRingNative from "TelemetryRingNative" /* 2131 */;
import SentryTelemetryDefault from "SentryTelemetry" /* 15986 */;
import NormalTelemetryDefault from "NormalTelemetry" /* 15987 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/telemetry_ring/native/index.tsx");

export const TelemetryRingLifecycle = telemetry_ring_TelemetryRingLifecycleDefault;
export const ZoomedInTelemetry = ZoomedInTelemetryDefault;
export const SentryTelemetry = SentryTelemetryDefault;
export const NormalTelemetry = NormalTelemetryDefault;
export const isZoomedExperimentEnabled = ZoomedInAnalyticsExperiment.isZoomedExperimentEnabled;
export const TelemetryChannel = TelemetryRingNative.TelemetryChannel;