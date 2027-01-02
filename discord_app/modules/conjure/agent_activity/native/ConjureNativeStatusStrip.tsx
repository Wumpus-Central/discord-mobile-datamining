// discord_app/modules/conjure/agent_activity/native/ConjureNativeStatusStrip.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import ConjurePublishTypes from "../../publish/ConjurePublishTypes.tsx";
import ConjureStatusLabels from "../ConjureStatusLabels.tsx";
import useConjureRetryCountdownDefault from "../useConjureRetryCountdown.tsx";
import ConjureUsageSheet from "../../usage/native/ConjureUsageSheet.tsx";
import ConjureNativeTurnTimerDefault from "ConjureNativeTurnTimer.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ConjurePublishStatusStore from "../../publish/ConjurePublishStatusStore.tsx";

require = fn;
function ThinkingIndicator(line) {
  line = line.line;
  const rotating = line.rotating;
  ({ immediate, retrying, paused } = line);
  let children;
  noop = undefined;
  let ref;
  closure_8 = undefined;
  closure_9 = undefined;
  const tmp = closure_10();
  const tmp2 = children(noop.useState(line), 2);
  children = tmp2[0];
  noop = tmp4;
  const tmp5 = children(noop.useState(retrying), 2);
  const first1 = tmp5[0];
  if (first1 !== retrying) {
    tmp5[1](retrying);
  }
  if (!immediate) {
    immediate = retrying;
  }
  if (!immediate) {
    immediate = first1;
  }
  if (!immediate) {
    immediate = line(paused[8]).isPublishLineSwitch(line, children);
    const obj2 = line(paused[8]);
  }
  if (immediate) {
    immediate = children !== line;
  }
  if (immediate) {
    tmp4(line);
  }
  obj.useRef(line);
  noop.useRef(children);
  ref = obj.useRef(null);
  items = [line];
  const effect = obj.useEffect(() => {
    closure_5.current = line;
  }, items);
  const items1 = [children];
  const effect1 = obj.useEffect(() => {
    closure_6.current = current;
  }, items1);
  closure_8 = obj.useRef(rotating);
  closure_9 = obj.useRef(0);
  const items2 = [rotating];
  const effect2 = obj.useEffect(() => {
    closure_8.current = rotating;
    let isRecallingLineResult = !rotating;
    if (!rotating) {
      isRecallingLineResult = ConjureStatusLabels.isRecallingLine(ref2.current);
    }
    if (isRecallingLineResult) {
      closure_4(ref.current);
    }
  }, items2);
  const items3 = [paused];
  const effect3 = obj.useEffect(() => {
    function beat() {
      if (ref4.current) {
        let num = 0;
        if (obj.isRecallingLine(ref2.current)) {
          num = ref.current + 1;
        }
        ref.current = num;
        obj = line(paused[8]);
        closure_1_4(line(paused[8]).recallingLine(ref.current));
        const tmp8Result = line(paused[8]);
      } else if (ref.current !== ref2.current) {
        closure_1_4(tmp.current);
      } else {
        const current = ref3.current;
        if (current != null) {
          current.play();
        }
      }
    }
    if (!beat) {
      closure_0 = null;
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => {
        beat();
        const interval = setInterval(beat, AI_LOADER_CYCLE_MS);
      }, line(paused[8]).INDICATOR_PASS_STAGGER_MS);
      return () => {
        clearTimeout(closure_1);
        if (null != closure_0) {
          const _clearInterval = clearInterval;
          clearInterval(closure_0);
        }
      };
    }
  }, items3);
  const obj3 = { style: tmp.indicator, children: null };
  let tmp18 = null;
  if (!paused) {
    tmp18 = closure_8(line(paused[9]).AILoader, { size: 10, color: "text-subtle" });
  }
  const items4 = [tmp18];
  const obj4 = { style: tmp.label, accessibilityElementsHidden: null, importantForAccessibility: null, children: null };
  let tmp23 = rotating;
  if (!rotating) {
    tmp23 = retrying;
  }
  obj4.accessibilityElementsHidden = tmp23;
  if (rotating) {
    let str = "no-hide-descendants";
  } else {
    str = "auto";
  }
  obj4.importantForAccessibility = str;
  if (!retrying) {
    if (!paused) {
      const obj5 = {
        ref,
        text: children,
        variant: "body-xs/medium",
        color: "text-subtle",
        duration: line(paused[8]).INDICATOR_PASS_MS,
        delay: null,
      };
      let tmp22Result = tmp22(line(paused[11]).AIShimmer, obj5);
    }
    obj4.children = tmp22Result;
    items4[1] = tmp22(tmp17, obj4);
    obj3.children = items4;
    return closure_9(tmp17, obj3);
  }
  tmp22Result = tmp22(line(paused[10]).Text, { variant: "body-xs/medium", color: "text-subtle", children });
}
const View = fn(17).View;
const AI_LOADER_CYCLE_MS = fn(11546).AI_LOADER_CYCLE_MS;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: nativeDefault.space.PX_12,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingTop: nativeDefault.space.PX_4,
    minHeight: nativeDefault.space.PX_4 + nativeDefault.space.PX_24,
  },
  activity: null,
  live: null,
  indicator: null,
  label: null,
  chip: null,
};
let obj3 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_12,
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingTop: nativeDefault.space.PX_4,
  minHeight: nativeDefault.space.PX_4 + nativeDefault.space.PX_24,
};
obj2.activity = {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  minHeight: nativeDefault.space.PX_16,
};
obj2.live = { flexShrink: 1 };
let obj4 = {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  minHeight: nativeDefault.space.PX_16,
};
obj2.indicator = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, alignSelf: "flex-start" };
obj2.label = { flexShrink: 1 };
let obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, alignSelf: "flex-start" };
obj2.chip = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_4,
  paddingVertical: nativeDefault.space.PX_4,
  paddingHorizontal: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
};
let closure_10 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/agent_activity/native/ConjureNativeStatusStrip.tsx");

export default function ConjureNativeStatusStrip(projectId) {
  projectId = projectId.projectId;
  ({ thinking, remixStartedAt, retry } = projectId);
  ({ turnStartedAt, compacting } = projectId);
  if (retry === undefined) {
    retry = null;
  }
  let flag = projectId.saving;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = projectId.recalling;
  if (flag2 === undefined) {
    flag2 = false;
  }
  ({ activity, projectUsage, connLabel, controlling, thinkingOpen, paused, connFailed, onToggleThinking } = projectId);
  if (paused === undefined) {
    paused = false;
  }
  const tmp = closure_10();
  items = [ConjurePublishStatusStore];
  const items1 = [projectId];
  const stateFromStores = projectId(504).useStateFromStores(
    items,
    () => {
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
      let publishing;
      if (publishStatus != null) {
        publishing = publishStatus.publishing;
      }
      return true === publishing;
    },
    items1,
  );
  const obj = projectId(504);
  const items2 = [ConjurePublishStatusStore];
  const items3 = [projectId];
  const stateFromStores1 = projectId(504).useStateFromStores(
    items2,
    () => {
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
      return ConjurePublishTypes.isConjurePublishAdding(
        publishStatus,
        ConjurePublishStatusStore.getPublishAdds(projectId),
      );
    },
    items3,
  );
  if (remixStartedAt == null) {
    let tmp7;
    if (thinking) {
      tmp7 = turnStartedAt;
    }
    remixStartedAt = tmp7;
  }
  let tmp8 = thinking;
  if (!thinking) {
    tmp8 = tmp6;
  }
  if (!tmp8) {
    tmp8 = flag;
  }
  let obj2 = projectId(504);
  const obj3 = {
    activity,
    compacting,
    retry,
    saving: flag,
    remixing: null != remixStartedAt,
    recalling: flag2,
    controlling,
    publishPending: null,
    publishing: null,
    publishAdds: null,
  };
  let tmp9 = stateFromStores;
  if (stateFromStores) {
    tmp9 = tmp8;
  }
  obj3.publishPending = tmp9;
  obj3.publishing = stateFromStores;
  obj3.publishAdds = stateFromStores1;
  const thinkingLabelResult = projectId(11554).thinkingLabel(obj3);
  const tmp2Result = projectId(11554);
  const tmp12 = useConjureRetryCountdownDefault(retry);
  const thinkingLabelTextResult = projectId(11554).thinkingLabelText(thinkingLabelResult, retry, tmp12);
  let runesUsedLabelsResult = null;
  if (null != projectUsage) {
    runesUsedLabelsResult = tmp2(11554).runesUsedLabels(projectUsage);
    const tmp2Result5 = tmp2(11554);
  }
  let tmp15 = null != activity;
  if (tmp15) {
    tmp15 = "" !== activity.text;
  }
  if (thinking) {
    if (!tmp15) {
      tmp15 = thinkingOpen;
    }
    thinking = tmp15;
  }
  [][0] = projectId;
  const obj4 = { style: tmp.row, children: null };
  const obj5 = { style: tmp.activity, children: null };
  const obj6 = { style: tmp.live, accessibilityRole: "none", accessibilityLiveRegion: "polite", children: null };
  if (!tmp8) {
    if (!flag2) {
      if (!controlling) {
        let tmp19Result4 = null;
      }
      obj6.children = tmp19Result4;
      const items4 = [closure_8(View, obj6)];
      let tmp19Result = null;
      if (null != remixStartedAt) {
        tmp19Result = null;
        if (!paused) {
          const obj7 = { startedAt: remixStartedAt, variant: "body-xs/medium" };
          tmp19Result = closure_8(ConjureNativeTurnTimerDefault, obj7);
        }
      }
      items4[1] = tmp19Result;
      obj5.children = items4;
      const items5 = [closure_9(View, obj5), ,];
      let tmp19Result3 = null;
      if (null != connLabel) {
        let str3 = "text-muted";
        if (connFailed) {
          str3 = "text-feedback-critical";
        }
        const obj8 = { variant: "body-xs/medium", color: str3, children: connLabel };
        tmp19Result3 = closure_8(tmp2(5926).Text, obj8);
      }
      items5[1] = tmp19Result3;
      let tmp17Result = null;
      if (null != runesUsedLabelsResult) {
        const obj9 = {
          accessibilityRole: "button",
          accessibilityLabel: runesUsedLabelsResult.aria,
          hitSlop: 8,
          style: tmp.chip,
          onPress: tmp16,
          children: null,
        };
        const obj10 = { variant: "body-xs/medium", color: "text-muted", children: runesUsedLabelsResult.text };
        const items6 = [closure_8(tmp2(5926).Text, obj10)];
        const obj11 = { size: "xxs", color: nativeDefault.colors.TEXT_MUTED };
        items6[1] = closure_8(tmp2(6139).CircleInformationIcon, obj11);
        obj9.children = items6;
        tmp17Result = closure_9(tmp2(7032).PressableOpacity, obj9);
      }
      items5[2] = tmp17Result;
      obj4.children = items5;
      return closure_9(View, obj4);
    }
  }
  const tmp21 = thinkingLabelResult === projectId(11554).RECALLING_LINES[0];
  let tmp22 = thinking;
  if (!thinking) {
    tmp22 = tmp21;
  }
  const tmp23 = thinkingLabelResult === _modDef4499.rOmyii;
  if (!tmp22) {
    tmp22 = tmp23;
  }
  const obj12 = {
    accessible: tmp22,
    accessibilityRole: null,
    accessibilityState: null,
    accessibilityLabel: null,
    accessibilityHint: null,
    hitSlop: 8,
    disabled: null,
    onPress: null,
    children: null,
  };
  let str2;
  if (thinking) {
    str2 = "button";
  }
  obj12.accessibilityRole = str2;
  let tmp24;
  if (thinking) {
    const obj13 = { expanded: thinkingOpen };
    tmp24 = obj13;
  }
  obj12.accessibilityState = tmp24;
  if (tmp23) {
    if (null != retry) {
      let retrySpokenLineResult = tmp2(11554).retrySpokenLine(retry);
      const tmp2Result6 = tmp2(11554);
    }
    obj12.accessibilityLabel = retrySpokenLineResult;
    let stringResult;
    if (thinking) {
      const intl = tmp2(1114).intl;
      stringResult = intl.string(_modDef4499["0Kemnh"]);
    }
    obj12.accessibilityHint = stringResult;
    obj12.disabled = !thinking;
    obj12.onPress = onToggleThinking;
    const obj14 = { line: thinkingLabelTextResult, rotating: tmp21, immediate: flag, retrying: tmp23, paused };
    obj12.children = closure_8(ThinkingIndicator, obj14);
    tmp19Result4 = closure_8(tmp2(7032).PressableOpacity, obj12);
  }
  if (thinking) {
    retrySpokenLineResult = thinkingLabelTextResult;
  }
  const tmp2Result4 = projectId(11554);
}
