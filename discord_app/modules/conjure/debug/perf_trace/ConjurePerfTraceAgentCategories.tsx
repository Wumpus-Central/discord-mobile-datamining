// discord_app/modules/conjure/debug/perf_trace/ConjurePerfTraceAgentCategories.tsx
import ConjurePerfTraceFormat from "ConjurePerfTraceFormat.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

function numberAttr(attrs, cache_read) {
  attrs = attrs.attrs;
  let tmp;
  if (attrs != null) {
    tmp = attrs[cache_read];
  }
  let num = 0;
  if (typeof tmp === "number") {
    num = tmp;
  }
  return num;
}
function serviceOf(nextResult) {
  const name = nextResult.name;
  const searchResult = name.search(/[.:]/);
  if (-1 === searchResult) {
    let name2 = nextResult.name;
  } else {
    const name1 = nextResult.name;
    name2 = name1.slice(0, searchResult);
  }
  return name2;
}
function traceModelUsage(arg0) {
  const obj = { calls: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0, costUsd: 0 };
  const iter = arg0.spans[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    if ("model" === serviceOf(nextResult)) {
      obj.calls = obj.calls + 1;
      obj.input = obj.input + numberAttr(tmp2, "in");
      obj.output = obj.output + numberAttr(tmp2, "out");
      obj.cacheRead = obj.cacheRead + numberAttr(tmp2, "cache_read");
      obj.cacheWrite = obj.cacheWrite + numberAttr(tmp2, "cache_write");
      obj.costUsd = obj.costUsd + numberAttr(tmp2, "cost_usd");
    }
    continue;
  }
  return obj;
}
let closure_2 = {
  op: "op",
  ws: "op",
  turn: "op",
  alarm: "op",
  side_chat: "op",
  session: "op",
  step: "op",
  model: "model",
  version_note: "model",
  tool: "tool",
  mcp: "tool",
  sandbox: "sandbox",
  worktree: "worktree",
  build: "build",
  deps: "build",
  api: "platform",
  state: "platform",
  publish: "platform",
  preview: "platform",
  healthcheck: "platform",
  usage: "platform",
  live: "platform",
  replay: "platform",
  launch: "op",
  request: "platform",
  template: "setup",
  workspace: "setup",
  declarations: "setup",
  manifest: "setup",
  storage: "setup",
  conversation: "setup",
  runtime: "setup",
  attachments: "setup",
  upstream: "setup",
  remix: "setup",
  repo: "setup",
};
let obj = {
  categories: null,
  categorize(arg0, arg1) {
    let str = closure_2[arg1];
    if (str == null) {
      str = "other";
    }
    return str;
  },
  summary: function modelSummary(arr) {
    const mapped = arr.map(traceModelUsage);
    let f137479 = (calls) => calls.calls;
    const reduced = mapped.reduce((acc, item) => acc + f137479(item), 0);
    f137479 = (output) => output.output;
    const reduced1 = mapped.reduce((acc, item) => acc + f137479(item), 0);
    f137479 = (cacheRead) => cacheRead.cacheRead;
    const reduced2 = mapped.reduce((acc, item) => acc + f137479(item), 0);
    f137479 = (cacheWrite) => cacheWrite.cacheWrite;
    const reduced3 = mapped.reduce((acc, item) => acc + f137479(item), 0);
    f137479 = (costUsd) => costUsd.costUsd;
    const reduced4 = mapped.reduce((acc, item) => acc + f137479(item), 0);
    let joined = null;
    if (0 !== reduced) {
      items = [ConjurePerfTraceFormat.formatSpanCount(reduced, "model call"), , , , ,];
      const _HermesInternal = HermesInternal;
      items[1] = "" + ConjurePerfTraceFormat.formatTokens(reduced1) + " in";
      const _HermesInternal2 = HermesInternal;
      items[2] = "" + ConjurePerfTraceFormat.formatTokens(reduced2) + " out";
      const _HermesInternal3 = HermesInternal;
      items[3] = "" + ConjurePerfTraceFormat.formatTokens(reduced3) + " cache read";
      const _HermesInternal4 = HermesInternal;
      items[4] = "" + ConjurePerfTraceFormat.formatTokens(reduced4) + " cache write";
      items[5] = ConjurePerfTraceFormat.formatUsd(tmp6);
      joined = items.join(" \u00B7 ");
    }
    return joined;
  },
};
let items = [
  { id: "op", label: "Operation" },
  { id: "model", label: "Model" },
  { id: "tool", label: "Tool" },
  { id: "setup", label: "Setup" },
  { id: "worktree", label: "Git worktree" },
  { id: "sandbox", label: "Sandbox" },
  { id: "build", label: "Build" },
  { id: "platform", label: "Platform" },
  { id: "other", label: "Other" },
];
obj.categories = items;
const result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/ConjurePerfTraceAgentCategories.tsx");

export const AGENT_CATEGORY_SET = obj;
