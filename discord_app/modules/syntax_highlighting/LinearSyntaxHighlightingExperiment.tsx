// discord_app/modules/syntax_highlighting/LinearSyntaxHighlightingExperiment.tsx
import MonitoringAgentDefault from "../monitoring/MonitoringAgent.tsx";
import MetricEvents from "../../../discord_common/js/shared/shared-constants/MetricEvents.tsx";
import ApexExperiment from "../experiments/apex/index.tsx";
import size from "../../../_runtime/metro/00002__.js";

const apexExperiment = ApexExperiment.createApexExperiment({
  name: "2026-12-syntax-highlighting-2",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
const result = size.fileFinishedImporting("modules/syntax_highlighting/LinearSyntaxHighlightingExperiment.tsx");

export const LinearSyntaxHighlightingExperiment = apexExperiment;
export function usesLinearHighlighter(language, enabled) {
  enabled = enabled.enabled;
  if (enabled) {
    enabled = null != language;
  }
  if (enabled) {
    enabled = "" !== language;
  }
  if (enabled) {
    enabled = "ansi" !== language;
  }
  return enabled;
}
export function measureHighlight(v2, message, fn) {
  items = ["engine:" + v2, "surface:" + message];
  try {
    const tmp8 = fn();
    const obj2 = { name: MetricEvents.MetricEvents.SYNTAX_HIGHLIGHTING_DURATION, tags: items };
    const _Math = Math;
    const _performance = performance;
    MonitoringAgentDefault.distribution(obj2, Math.round(1000 * (performance.now() - tmp6)));
    if (null == tmp8) {
      const obj3 = { name: MetricEvents.MetricEvents.SYNTAX_HIGHLIGHTING_PLAINTEXT, tags: items };
      MonitoringAgentDefault.increment(obj3);
      const tmp10Result = MonitoringAgentDefault;
    }
    return tmp8;
  } catch (tmp17) {
    const obj4 = { name: MetricEvents.MetricEvents.SYNTAX_HIGHLIGHTING_DURATION, tags: tmp3 };
    ({ Math: _Math2, performance: _performance2 } = tmp2);
    MonitoringAgentDefault.distribution(obj4, _Math2.round(1000 * (_performance2.now() - tmp5)));
    if (null == tmp) {
      const obj6 = { name: MetricEvents.MetricEvents.SYNTAX_HIGHLIGHTING_PLAINTEXT, tags: tmp3 };
      MonitoringAgentDefault.increment(obj6);
      const tmp18Result = MonitoringAgentDefault;
    }
    throw tmp17;
  }
}
