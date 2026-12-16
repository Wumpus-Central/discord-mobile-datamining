// discord_app/modules/conjure/debug/native/ConjureDebugAgentTab.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4451 from "../../intl/ConjureUntranslated.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import ConjureUsageTypes from "../../usage/ConjureUsageTypes.tsx";
import ConjureDebugLabels from "../ConjureDebugLabels.tsx";
import ConjureDebugFormat from "../ConjureDebugFormat.tsx";
import ConjureDebugPrimitives from "ConjureDebugPrimitives.tsx";
import ConjureDebugAnalytics from "../ConjureDebugAnalytics.tsx";
import useConjureDebugAgentStateDefault from "../useConjureDebugAgentState.tsx";
import ConjureDebugGitSection from "ConjureDebugGitSection.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function roleRow(intl34, codegen) {
  const obj = { label: intl34, value: null, hint: null };
  const intl = util.intl;
  const obj2 = { count: null };
  const obj3 = ConjureDebugFormat;
  obj2.count = obj3.formatCount(ConjureUsageTypes.runeCount(codegen));
  obj.value = intl.formatToPlainString(_modDef4451.yHJxuP, obj2);
  const intl2 = util.intl;
  const obj5 = { input: null, output: null, cacheRead: null };
  obj5.input = ConjureDebugFormat.formatCount(codegen.input_tokens);
  obj5.output = ConjureDebugFormat.formatCount(codegen.output_tokens);
  obj5.cacheRead = ConjureDebugFormat.formatCount(codegen.cache_read_input_tokens);
  obj.hint = intl2.formatToPlainString(_modDef4451.yxj1Va, obj5);
  return React4(ConjureDebugPrimitives.DebugStatRow, obj);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, Fragment: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5310);
let obj2 = { tab: { gap: nativeDefault.space.PX_24 }, forceCompaction: null };
let obj3 = { gap: nativeDefault.space.PX_24 };
obj2.forceCompaction = { gap: nativeDefault.space.PX_8 };
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/debug/native/ConjureDebugAgentTab.tsx");

export default function ConjureDebugAgentTab(arg0) {
  ({ projectId, status } = arg0);
  ({ fetchState, onRefresh } = arg0);
  const tmp = closure_7();
  const tmp4 = useConjureDebugAgentStateDefault(projectId, status);
  ({ lastTurn, lastCompaction, lastDecline, forceState, restartState, lifetime, limits, session, contextCeiling } =
    tmp4);
  let tmp5 = null;
  ({ turnRunning, handleForceCompaction, handleForceCompactionOverride, handleRestartWorkspace } = tmp4);
  if (typeof forceState === "object") {
    tmp5 = forceState;
  }
  const obj = { style: tmp.tab, children: null };
  let generated_at;
  if (status != null) {
    generated_at = status.generated_at;
  }
  if (generated_at == null) {
    generated_at = null;
  }
  items = [
    React4(ConjureDebugPrimitives.DebugSnapshotToolbar, { generatedAt: generated_at, fetchState, onRefresh }),
    ,
    ,
    ,
    ,
    ,
  ];
  const obj2 = { title: null, children: null };
  const intl = util.intl;
  obj2.title = intl.string(_modDef4451.JghNal);
  if (null == lifetime) {
    const obj3 = { children: null };
    const intl3 = util.intl;
    obj3.children = intl3.string(_modDef4451.s0U5Fv);
    let tmp6Result5 = React4(ConjureDebugPrimitives.DebugNote, obj3);
  } else {
    const obj4 = { label: null, value: null, hint: null };
    const intl32 = util.intl;
    obj4.label = intl32.string(_modDef4451["9nqym2"]);
    const tmp9Result = ConjureDebugFormat;
    obj4.value = tmp9Result.formatCount(ConjureUsageTypes.runesFromUsd(lifetime.cost_usd));
    const intl33 = util.intl;
    const obj5 = { count: null };
    const tmp9Result24 = ConjureUsageTypes;
    obj5.count = ConjureDebugFormat.formatCount(lifetime.turns);
    obj4.hint = intl33.formatToPlainString(_modDef4451.NCdUIh, obj5);
    const items1 = [React4(ConjureDebugPrimitives.DebugStatRow, obj4), , , ,];
    const intl34 = util.intl;
    items1[1] = roleRow(intl34.string(_modDef4451.xtxP0e), lifetime.orchestrator);
    const intl35 = util.intl;
    items1[2] = roleRow(intl35.string(_modDef4451["9Sj3SX"]), lifetime.codegen);
    const intl36 = util.intl;
    const tmp9Result25 = ConjureDebugFormat;
    const stringResult = intl36.string(_modDef4451.ANCEo3);
    items1[3] = roleRow(stringResult, ConjureUsageTypes.usageOrEmpty(lifetime.compaction));
    let outcomes;
    if (status != null) {
      const agent = status.agent;
      if (agent != null) {
        outcomes = agent.outcomes;
      }
    }
    let tmp8Result6 = null;
    if (null != outcomes) {
      const _Object = Object;
      tmp8Result6 = null;
      if (Object.keys(status.agent.outcomes).length > 0) {
        const obj6 = { label: null, value: null };
        const intl2 = util.intl;
        obj6.label = intl2.string(_modDef4451.SQHm7C);
        const _Object2 = Object;
        const entries = Object.entries(status.agent.outcomes);
        const sorted = entries.sort((arg0, arg1) => {
          [, tmp] = arg0;
          [, tmp2] = arg1;
          return tmp2 - tmp;
        });
        const mapped = sorted.map((item) => {
          [tmp, tmp2] = item;
          return "" + ConjureDebugFormat.formatCount(tmp2) + " " + tmp;
        });
        obj6.value = mapped.join(" \u00B7 ");
        tmp8Result6 = React4(ConjureDebugPrimitives.DebugStatRow, obj6);
      }
    }
    const obj7 = { children: null };
    items1[4] = tmp8Result6;
    obj7.children = items1;
    tmp6Result5 = timestampProducer(hasOwnProperty, obj7);
    const tmp9Result26 = ConjureUsageTypes;
  }
  obj2.children = tmp6Result5;
  items[1] = React4(ConjureDebugPrimitives.DebugSection, obj2);
  const obj8 = { title: null, children: null };
  const intl4 = util.intl;
  obj8.title = intl4.string(_modDef4451.dZHPE5);
  if (null == lastTurn) {
    const obj9 = { children: null };
    const intl5 = util.intl;
    obj9.children = intl5.string(_modDef4451.DfVjal);
    let tmp8Result7 = React4(ConjureDebugPrimitives.DebugNote, obj9);
  } else {
    const intl37 = util.intl;
    const items2 = [roleRow(intl37.string(_modDef4451["7X3i9d"]), lastTurn.total)];
    const obj10 = { label: null, value: null };
    const intl38 = util.intl;
    obj10.label = intl38.string(_modDef4451["8OUg09"]);
    let cache_hit_rate = lastTurn.cache_hit_rate;
    if (cache_hit_rate == null) {
      cache_hit_rate = ConjureUsageTypes.cacheHitRate(lastTurn.total);
      const tmp9Result27 = ConjureUsageTypes;
    }
    const obj11 = { children: null };
    const _HermesInternal = HermesInternal;
    obj10.value = "" + Math.round(100 * cache_hit_rate) + "%";
    items2[1] = React4(ConjureDebugPrimitives.DebugStatRow, obj10);
    obj11.children = items2;
    tmp8Result7 = timestampProducer(hasOwnProperty, obj11);
  }
  obj8.children = tmp8Result7;
  items[2] = React4(ConjureDebugPrimitives.DebugSection, obj8);
  const obj12 = { title: null, children: null };
  const intl6 = util.intl;
  obj12.title = intl6.string(_modDef4451.NbRk9a);
  if (null != lastCompaction) {
    if (null != contextCeiling) {
      const obj13 = { children: null };
      const obj14 = { label: null, used: null, max: null, formatValue: null };
      const intl9 = util.intl;
      obj14.label = intl9.string(_modDef4451.Kw5wiQ);
      obj14.used = lastCompaction.tokensAfter;
      obj14.max = contextCeiling;
      obj14.formatValue = ConjureDebugFormat.formatCount;
      const items3 = [React4(ConjureDebugPrimitives.DebugMeter, obj14)];
      const obj15 = { label: null, value: null, hint: null };
      const intl10 = util.intl;
      obj15.label = intl10.string(_modDef4451.mRbSns);
      const tmp9Result28 = ConjureDebugFormat;
      const formatCountResult = ConjureDebugFormat.formatCount(lastCompaction.tokensBefore);
      const _HermesInternal2 = HermesInternal;
      obj15.value = "" + formatCountResult + " \u2192 " + ConjureDebugFormat.formatCount(lastCompaction.tokensAfter);
      const intl11 = util.intl;
      const obj16 = { count: null, time: null };
      const tmp9Result29 = ConjureDebugFormat;
      obj16.count = ConjureDebugFormat.formatCount(lastCompaction.retainedMessages);
      const tmp9Result30 = ConjureDebugFormat;
      obj16.time = ConjureDebugFormat.formatObservedAt(lastCompaction.observedAt);
      obj15.hint = intl11.formatToPlainString(_modDef4451.Vq3skS, obj16);
      items3[1] = React4(ConjureDebugPrimitives.DebugStatRow, obj15);
      obj13.children = items3;
      let tmp8Result11 = timestampProducer(hasOwnProperty, obj13);
      const tmp9Result31 = ConjureDebugFormat;
    }
    const items4 = [tmp8Result11, , , ,];
    let tmp8Result8 = null;
    if (null != lastDecline) {
      const obj17 = { label: null, value: null, critical: true, hint: null };
      const intl12 = util.intl;
      obj17.label = intl12.string(_modDef4451["4BX5KK"]);
      const tmp9Result32 = ConjureDebugFormat;
      const formatCountResult1 = ConjureDebugFormat.formatCount(lastDecline.projected);
      const _HermesInternal3 = HermesInternal;
      obj17.value = "" + formatCountResult1 + " / " + ConjureDebugFormat.formatCount(lastDecline.threshold);
      const intl13 = util.intl;
      const obj18 = { time: null };
      const tmp9Result33 = ConjureDebugFormat;
      obj18.time = ConjureDebugFormat.formatObservedAt(lastDecline.observedAt);
      obj17.hint = intl13.formatToPlainString(_modDef4451["6ngCax"], obj18);
      tmp8Result8 = React4(ConjureDebugPrimitives.DebugStatRow, obj17);
      const tmp9Result34 = ConjureDebugFormat;
    }
    items4[1] = tmp8Result8;
    const obj19 = { style: tmp.forceCompaction, children: null };
    const obj20 = { variant: "secondary", size: "sm", text: null, disabled: null, onPress: null };
    const intl14 = util.intl;
    obj20.text = intl14.string(_modDef4451["1EiJeb"]);
    obj20.disabled = "pending" === forceState;
    obj20.onPress = handleForceCompaction;
    const items5 = [React4(components_Button_Button.Button, obj20), ,];
    let str10 = "text-muted";
    if (null != tmp5) {
      str10 = "text-muted";
      if ("compacted" !== tmp5.outcome) {
        str10 = "text-feedback-critical";
      }
    }
    const obj21 = {
      variant: "body-xs/normal",
      color: str10,
      children: ConjureDebugLabels.forceCompactionStatus(forceState),
    };
    items5[1] = React4(Text_Text.Text, obj21);
    let pendingTurn;
    if (tmp5 != null) {
      pendingTurn = tmp5.pendingTurn;
    }
    let tmp6Result6 = null;
    if (true === pendingTurn) {
      const obj22 = { children: null };
      const obj23 = { variant: "critical-primary", size: "sm", text: null, onPress: null };
      const intl39 = util.intl;
      obj23.text = intl39.string(_modDef4451.ZxG2AI);
      obj23.onPress = handleForceCompactionOverride;
      const items6 = [React4(components_Button_Button.Button, obj23)];
      const obj24 = { variant: "body-xs/normal", color: "text-muted", children: null };
      const intl40 = util.intl;
      obj24.children = intl40.string(_modDef4451.V73vdN);
      items6[1] = React4(Text_Text.Text, obj24);
      obj22.children = items6;
      tmp6Result6 = timestampProducer(hasOwnProperty, obj22);
    }
    items5[2] = tmp6Result6;
    obj19.children = items5;
    items4[2] = timestampProducer(View, obj19);
    const obj25 = { style: tmp.forceCompaction, children: null };
    const obj26 = { variant: "secondary", size: "sm", text: null, loading: null, disabled: null, onPress: null };
    const intl15 = util.intl;
    obj26.text = intl15.string(_modDef4451["5qCjBu"]);
    let tmp26 = "pending" === restartState;
    obj26.loading = tmp26;
    if (!tmp26) {
      tmp26 = turnRunning;
    }
    obj26.disabled = tmp26;
    obj26.onPress = handleRestartWorkspace;
    const items7 = [React4(components_Button_Button.Button, obj26)];
    let str12 = "text-muted";
    if (typeof restartState === "object") {
      str12 = "text-muted";
      if ("restarted" !== restartState.outcome) {
        str12 = "text-feedback-critical";
      }
    }
    const obj27 = { variant: "body-xs/normal", accessibilityLiveRegion: "polite", color: str12, children: null };
    const tmp9Result35 = ConjureDebugLabels;
    obj27.children = ConjureDebugLabels.sandboxRestartStatus(restartState);
    items7[1] = React4(Text_Text.Text, obj27);
    obj25.children = items7;
    items4[3] = timestampProducer(View, obj25);
    const obj28 = { projectId };
    items4[4] = React4(ConjureDebugGitSection.ConjureDebugRestartAgent, obj28);
    obj12.children = items4;
    items[3] = timestampProducer(ConjureDebugPrimitives.DebugSection, obj12);
    const obj29 = { projectId };
    items[4] = React4(ConjureDebugGitSection.ConjureDebugGitSection, obj29);
    if (null != session) {
      const obj30 = { title: null, children: null };
      const intl16 = util.intl;
      obj30.title = intl16.string(_modDef4451.EsSzCS);
      let tmp6Result7 = null;
      if (null != session) {
        const obj31 = { label: null, value: null, hint: null };
        const intl17 = util.intl;
        obj31.label = intl17.string(_modDef4451.CLXHAs);
        obj31.value = ConjureDebugFormat.formatObservedAt(session.instance_since);
        const intl18 = util.intl;
        obj31.hint = intl18.string(_modDef4451.UCwUEX);
        const items8 = [React4(ConjureDebugPrimitives.DebugStatRow, obj31), , ,];
        const obj32 = { label: null, value: null };
        const intl19 = util.intl;
        obj32.label = intl19.string(_modDef4451["8V8e1Z"]);
        const tmp9Result37 = ConjureDebugFormat;
        obj32.value = ConjureDebugFormat.formatCount(session.sockets);
        items8[1] = React4(ConjureDebugPrimitives.DebugStatRow, obj32);
        const obj33 = { label: null, value: null };
        const intl20 = util.intl;
        obj33.label = intl20.string(_modDef4451["4pBzYW"]);
        const intl21 = util.intl;
        const tmp2Result = _modDef4451;
        obj33.value = intl21.string(session.turn_inflight ? tmp2Result.Wv025I : tmp2Result["7/lsFY"]);
        items8[2] = React4(ConjureDebugPrimitives.DebugStatRow, obj33);
        let tmp8Result9 = null;
        if (session.queued_messages > 0) {
          const obj34 = { label: null, value: null };
          const intl22 = util.intl;
          obj34.label = intl22.string(_modDef4451["3oUYnv"]);
          obj34.value = ConjureDebugFormat.formatCount(session.queued_messages);
          tmp8Result9 = React4(ConjureDebugPrimitives.DebugStatRow, obj34);
          const tmp9Result39 = ConjureDebugFormat;
        }
        const obj35 = { children: null };
        items8[3] = tmp8Result9;
        obj35.children = items8;
        tmp6Result7 = timestampProducer(hasOwnProperty, obj35);
        const tmp9Result38 = ConjureDebugFormat;
      }
      const items9 = [tmp6Result7];
      let analytics;
      if (status != null) {
        analytics = status.analytics;
      }
      let tmp8Result10 = null;
      if (null != analytics) {
        const obj36 = { analytics: status.analytics };
        tmp8Result10 = React4(ConjureDebugAnalytics.ConjureDebugAgentAnalyticsRows, obj36);
      }
      items9[1] = tmp8Result10;
      obj30.children = items9;
      let tmp6Result8 = timestampProducer(ConjureDebugPrimitives.DebugSection, obj30);
    } else {
      let analytics1;
      if (status != null) {
        analytics1 = status.analytics;
      }
      tmp6Result8 = null;
    }
    items[5] = tmp6Result8;
    let tmp6Result9 = null;
    if (null != limits) {
      const obj37 = { title: null, children: null };
      const intl23 = util.intl;
      obj37.title = intl23.string(_modDef4451["LEIhp/"]);
      const obj38 = { label: null, value: null };
      const intl24 = util.intl;
      obj38.label = intl24.string(_modDef4451.IlDBN3);
      obj38.value = ConjureDebugFormat.formatCount(limits.max_subagent_iterations);
      const items10 = [React4(ConjureDebugPrimitives.DebugStatRow, obj38), , , , ,];
      const obj39 = { label: null, value: null };
      const intl25 = util.intl;
      obj39.label = intl25.string(_modDef4451["ZdzKR+"]);
      const intl26 = util.intl;
      const obj40 = { count: null };
      const tmp9Result40 = ConjureDebugFormat;
      obj40.count = ConjureDebugFormat.formatCount(limits.context_window_tokens);
      obj39.value = intl26.formatToPlainString(_modDef4451.yHJxuP, obj40);
      items10[1] = React4(ConjureDebugPrimitives.DebugStatRow, obj39);
      const obj41 = { label: null, value: null };
      const intl27 = util.intl;
      obj41.label = intl27.string(_modDef4451.cIhN2W);
      const intl28 = util.intl;
      const obj42 = { count: null };
      const tmp9Result41 = ConjureDebugFormat;
      obj42.count = ConjureDebugFormat.formatCount(limits.per_turn_max_output_tokens);
      obj41.value = intl28.formatToPlainString(_modDef4451.yHJxuP, obj42);
      items10[2] = React4(ConjureDebugPrimitives.DebugStatRow, obj41);
      const obj43 = { label: null, value: null };
      const intl29 = util.intl;
      obj43.label = intl29.string(_modDef4451["+fOn/q"]);
      const tmp9Result42 = ConjureDebugFormat;
      obj43.value = ConjureDebugFormat.formatCount(limits.max_user_message_chars);
      items10[3] = React4(ConjureDebugPrimitives.DebugStatRow, obj43);
      const obj44 = { label: null, value: null };
      const intl30 = util.intl;
      obj44.label = intl30.string(_modDef4451.kIHga0);
      const tmp9Result43 = ConjureDebugFormat;
      obj44.value = ConjureDebugFormat.formatCount(limits.max_build_attempts);
      items10[4] = React4(ConjureDebugPrimitives.DebugStatRow, obj44);
      const obj45 = { label: null, value: null };
      const intl31 = util.intl;
      obj45.label = intl31.string(_modDef4451.Iw03yW);
      const tmp9Result44 = ConjureDebugFormat;
      obj45.value = ConjureDebugFormat.formatCount(limits.max_session_attempts);
      items10[5] = React4(ConjureDebugPrimitives.DebugStatRow, obj45);
      obj37.children = items10;
      tmp6Result9 = timestampProducer(ConjureDebugPrimitives.DebugSection, obj37);
      const tmp9Result45 = ConjureDebugFormat;
    }
    items[6] = tmp6Result9;
    obj.children = items;
    return timestampProducer(View, obj);
  }
  if (null != contextCeiling) {
    const intl8 = util.intl;
    const obj46 = { ceiling: ConjureDebugFormat.formatCount(contextCeiling) };
    let formatToPlainStringResult = intl8.formatToPlainString(_modDef4451.GMLCNv, obj46);
    const tmp9Result46 = ConjureDebugFormat;
  } else {
    const intl7 = util.intl;
    formatToPlainStringResult = intl7.string(_modDef4451.s0U5Fv);
  }
  tmp8Result11 = React4(ConjureDebugPrimitives.DebugNote, { children: formatToPlainStringResult });
}
