// === Module 17940: FRAME_BUDGET_MS ===

// Module 17940 (FRAME_BUDGET_MS)
import startFrameMonitor from "startFrameMonitor" /* 17942 */;
import useMountTimerDefault from "useMountTimer" /* 17943 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 17944 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 17945 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 17946 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 17947 */;
import MountMeasureDefault from "MountMeasure" /* 17948 */;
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