// === Module 1247: TelemetryRingLifecycle ===

// Module 1247 (TelemetryRingLifecycle)
import telemetry_ring_TelemetryRingLifecycleDefault from "telemetry_ring/TelemetryRingLifecycle" /* 1248 */;
import ZoomedInTelemetryDefault from "ZoomedInTelemetry" /* 2131 */;
import ZoomedInAnalyticsExperiment from "ZoomedInAnalyticsExperiment" /* 2132 */;
import TelemetryRingNative from "TelemetryRingNative" /* 2135 */;
import SentryTelemetryDefault from "SentryTelemetry" /* 16547 */;
import NormalTelemetryDefault from "NormalTelemetry" /* 16548 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/telemetry_ring/native/index.tsx");

export const TelemetryRingLifecycle = telemetry_ring_TelemetryRingLifecycleDefault;
export const ZoomedInTelemetry = ZoomedInTelemetryDefault;
export const SentryTelemetry = SentryTelemetryDefault;
export const NormalTelemetry = NormalTelemetryDefault;
export const isZoomedExperimentEnabled = ZoomedInAnalyticsExperiment.isZoomedExperimentEnabled;
export const TelemetryChannel = TelemetryRingNative.TelemetryChannel;