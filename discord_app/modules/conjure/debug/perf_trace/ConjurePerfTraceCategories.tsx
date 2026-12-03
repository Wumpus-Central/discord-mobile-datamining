// discord_app/modules/conjure/debug/perf_trace/ConjurePerfTraceCategories.tsx
import ConjurePerfTraceAgentCategories from "ConjurePerfTraceAgentCategories.tsx";
import ConjurePerfTraceLaunchCategories from "ConjurePerfTraceLaunchCategories.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const obj = {
  agent: ConjurePerfTraceAgentCategories.AGENT_CATEGORY_SET,
  launch: ConjurePerfTraceLaunchCategories.LAUNCH_CATEGORY_SET,
};
const result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/ConjurePerfTraceCategories.tsx");

export function perfTraceCategorySet(trace) {
  return obj[trace.category_set];
}
