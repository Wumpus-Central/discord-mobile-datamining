// === Module 17383: FRAME_BUDGET_MS ===

// Module 17383 (FRAME_BUDGET_MS)
import startFrameMonitor from "startFrameMonitor" /* 17385 */;
import useMountTimerDefault from "useMountTimer" /* 17386 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 17387 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 17388 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 17389 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 17390 */;
import MountMeasureDefault from "MountMeasure" /* 17391 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const result = size.fileFinishedImporting("modules/devtools/native/components/screens/performance/index.tsx");
for (const key10018 in require("types")) {
  arg5[key10018] = require("types")[key10018];
  continue;
}

export const FRAME_BUDGET_MS = startFrameMonitor.FRAME_BUDGET_MS;
export const startFrameMonitor = startFrameMonitor.startFrameMonitor;
export const useMountTimer = useMountTimerDefault;
export const useFrameMonitor = useFrameMonitorDefault;
export const useBenchmarkResults = useBenchmarkResultsDefault;
export const BenchmarkResultsList = BenchmarkResultsListDefault;
export const ScrollBenchmark = ScrollBenchmarkDefault;
export const MountMeasure = MountMeasureDefault;