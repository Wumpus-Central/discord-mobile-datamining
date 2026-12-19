// discord_app/modules/conjure/agent_activity/native/ConjureNativeStatusStrip.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef4434 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import ConjurePublishTypes from "../../publish/ConjurePublishTypes.tsx";
import useConjureRetryCountdownDefault from "../useConjureRetryCountdown.tsx";
import ConjureStatusLabels from "../ConjureStatusLabels.tsx";
import ConjureUsageSheet from "../../usage/native/ConjureUsageSheet.tsx";
import ConjureQueuedSheet from "../../chat/native/ConjureQueuedSheet.tsx";
import ConjureNativeTurnTimerDefault from "ConjureNativeTurnTimer.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ConjurePublishStatusStore from "../../publish/ConjurePublishStatusStore.tsx";

const ConjureUsageSheetDefault = ConjureUsageSheet;

require = fn;
function ThinkingIndicator(line) {
  line = line.line;
  const rotating = line.rotating;
  ({ immediate, retrying } = line);
  text = undefined;
  noop = undefined;
  let ref2;
  let ref;
  closure_7 = undefined;
  closure_8 = undefined;
  const tmp = closure_10();
  [text] = noop.useState(line);
  _slicedToArray = tmp4;
  const tmp5 = _slicedToArray(noop.useState(retrying), 2);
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
    immediate = line(text[8]).isPublishLineSwitch(line, text);
    const obj2 = line(text[8]);
  }
  if (immediate) {
    immediate = text !== line;
  }
  if (immediate) {
    tmp4(line);
  }
  noop = obj.useRef(line);
  ref2 = obj.useRef(text);
  ref = obj.useRef(null);
  items = [line];
  const effect = obj.useEffect(() => {
    closure_4.current = line;
  }, items);
  const items1 = [text];
  const effect1 = obj.useEffect(() => {
    closure_5.current = current;
  }, items1);
  closure_7 = obj.useRef(rotating);
  closure_8 = obj.useRef(0);
  const items2 = [rotating];
  const effect2 = obj.useEffect(() => {
    closure_7.current = rotating;
    let isRecallingLineResult = !rotating;
    if (!rotating) {
      isRecallingLineResult = ConjureStatusLabels.isRecallingLine(ref2.current);
    }
    if (isRecallingLineResult) {
      closure_3(ref.current);
    }
  }, items2);
  const effect3 = obj.useEffect(() => {
    function beat() {
      if (ref4.current) {
        let num = 0;
        if (obj.isRecallingLine(ref2.current)) {
          num = ref.current + 1;
        }
        ref.current = num;
        obj = line(first[8]);
        closure_1_3(line(first[8]).recallingLine(ref.current));
        const tmp8Result = line(first[8]);
      } else if (ref.current !== ref2.current) {
        closure_1_3(tmp.current);
      } else {
        const current = ref3.current;
        if (current != null) {
          current.play();
        }
      }
    }
    closure_0 = null;
    const timeout = setTimeout(() => {
      beat();
      const interval = setInterval(beat, AI_LOADER_CYCLE_MS);
    }, line(first[8]).INDICATOR_PASS_STAGGER_MS);
    return () => {
      clearTimeout(closure_2);
      if (null != closure_0) {
        const _clearInterval = clearInterval;
        clearInterval(closure_0);
      }
    };
  }, []);
  const obj3 = { style: tmp.indicator, children: null };
  const items3 = [closure_8(line(text[9]).AILoader, { size: 10, color: "text-subtle" })];
  const obj4 = { style: tmp.label, accessibilityElementsHidden: null, importantForAccessibility: null, children: null };
  let tmp21 = rotating;
  if (!rotating) {
    tmp21 = retrying;
  }
  obj4.accessibilityElementsHidden = tmp21;
  if (rotating) {
    let str = "no-hide-descendants";
  } else {
    str = "auto";
  }
  obj4.importantForAccessibility = str;
  if (retrying) {
    const obj5 = { variant: "body-xs/medium", color: "text-subtle", children: text };
    let tmp18Result = tmp18(tmp19(tmp20[10]).Text, obj5);
  } else {
    const obj6 = {
      ref,
      text,
      variant: "body-xs/medium",
      color: "text-subtle",
      duration: tmp19(tmp20[8]).INDICATOR_PASS_MS,
      delay: null,
    };
    tmp18Result = tmp18(tmp19(tmp20[11]).AIShimmer, obj6);
  }
  obj4.children = tmp18Result;
  items3[1] = closure_8(ref2, obj4);
  obj3.children = items3;
  return closure_9(ref2, obj3);
}
const View = fn(17).View;
const AI_LOADER_CYCLE_MS = fn(15799).AI_LOADER_CYCLE_MS;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5299);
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
  queuedChip: null,
  queuedPreview: null,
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
obj2.queuedChip = { flexShrink: 1, minWidth: 0 };
obj2.queuedPreview = { flexShrink: 1 };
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
  ({ activity, projectUsage, connLabel, controlling, thinkingOpen, queuedCount, connFailed, onToggleThinking } =
    projectId);
  if (queuedCount === undefined) {
    queuedCount = 0;
  }
  const queuedPreview = projectId.queuedPreview;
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
  const thinkingLabelResult = projectId(19474).thinkingLabel(obj3);
  const tmp2Result = projectId(19474);
  const tmp12 = useConjureRetryCountdownDefault(retry);
  const thinkingLabelTextResult = projectId(19474).thinkingLabelText(thinkingLabelResult, retry, tmp12);
  let runesUsedLabelsResult = null;
  if (null != projectUsage) {
    runesUsedLabelsResult = tmp2(19474).runesUsedLabels(projectUsage);
    const tmp2Result5 = tmp2(19474);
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
  const items4 = [projectId];
  [][0] = projectId;
  const callback = noop.useCallback(() => {
    const obj2 = {
      content: React5(ConjureUsageSheetDefault, { projectId }),
      key: ConjureUsageSheet.CONJURE_USAGE_SHEET_KEY,
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items4);
  const obj4 = { style: tmp.row, children: null };
  const obj5 = { style: tmp.activity, children: null };
  const obj6 = { style: tmp.live, accessibilityRole: "none", accessibilityLiveRegion: "polite", children: null };
  if (!tmp8) {
    if (!flag2) {
      if (!controlling) {
        let tmp20Result6 = null;
      }
      obj6.children = tmp20Result6;
      const items5 = [closure_8(View, obj6)];
      let tmp20Result = null;
      if (null != remixStartedAt) {
        const obj7 = { startedAt: remixStartedAt, variant: "body-xs/medium" };
        tmp20Result = closure_8(ConjureNativeTurnTimerDefault, obj7);
      }
      items5[1] = tmp20Result;
      obj5.children = items5;
      const items6 = [closure_9(View, obj5), , ,];
      let tmp20Result4 = null;
      if (null != connLabel) {
        let str3 = "text-muted";
        if (connFailed) {
          str3 = "text-feedback-critical";
        }
        const obj8 = { variant: "body-xs/medium", color: str3, children: connLabel };
        tmp20Result4 = closure_8(tmp2(5827).Text, obj8);
      }
      items6[1] = tmp20Result4;
      let tmp18Result = null;
      if (queuedCount > 0) {
        const obj9 = { accessibilityRole: "button", hitSlop: 8, style: null, onPress: null, children: null };
        const items7 = [,];
        ({ chip: arr8[0], queuedChip: arr8[1] } = tmp);
        obj9.style = items7;
        obj9.onPress = tmp17;
        const obj10 = { variant: "body-xs/medium", color: "text-muted", children: null };
        const intl2 = tmp2(1114).intl;
        const obj11 = { count: queuedCount };
        obj10.children = intl2.formatToPlainString(_modDef4434.REnNUn, obj11);
        const items8 = [closure_8(tmp2(5827).Text, obj10)];
        let tmp20Result5 = null;
        if (null != queuedPreview) {
          tmp20Result5 = null;
          if ("" !== queuedPreview) {
            const obj12 = {
              variant: "body-xs/normal",
              color: "text-default",
              lineClamp: 1,
              style: tmp.queuedPreview,
              children: queuedPreview,
            };
            tmp20Result5 = closure_8(tmp2(5827).Text, obj12);
          }
        }
        items8[1] = tmp20Result5;
        obj9.children = items8;
        tmp18Result = closure_9(tmp2(6933).PressableOpacity, obj9);
      }
      items6[2] = tmp18Result;
      let tmp18Result2 = null;
      if (null != runesUsedLabelsResult) {
        const obj13 = {
          accessibilityRole: "button",
          accessibilityLabel: runesUsedLabelsResult.aria,
          hitSlop: 8,
          style: tmp.chip,
          onPress: callback,
          children: null,
        };
        const obj14 = { variant: "body-xs/medium", color: "text-muted", children: runesUsedLabelsResult.text };
        const items9 = [closure_8(tmp2(5827).Text, obj14)];
        const obj15 = { size: "xxs", color: nativeDefault.colors.TEXT_MUTED };
        items9[1] = closure_8(tmp2(6040).CircleInformationIcon, obj15);
        obj13.children = items9;
        tmp18Result2 = closure_9(tmp2(6933).PressableOpacity, obj13);
      }
      items6[3] = tmp18Result2;
      obj4.children = items6;
      return closure_9(View, obj4);
    }
  }
  const tmp22 = thinkingLabelResult === projectId(19474).RECALLING_LINES[0];
  let tmp23 = thinking;
  if (!thinking) {
    tmp23 = tmp22;
  }
  const tmp24 = thinkingLabelResult === _modDef4434.rOmyii;
  if (!tmp23) {
    tmp23 = tmp24;
  }
  const obj16 = {
    accessible: tmp23,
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
  obj16.accessibilityRole = str2;
  let tmp25;
  if (thinking) {
    const obj17 = { expanded: thinkingOpen };
    tmp25 = obj17;
  }
  obj16.accessibilityState = tmp25;
  if (tmp24) {
    if (null != retry) {
      let retrySpokenLineResult = tmp2(19474).retrySpokenLine(retry);
      const tmp2Result6 = tmp2(19474);
    }
    obj16.accessibilityLabel = retrySpokenLineResult;
    let stringResult;
    if (thinking) {
      const intl = tmp2(1114).intl;
      stringResult = intl.string(_modDef4434["0Kemnh"]);
    }
    obj16.accessibilityHint = stringResult;
    obj16.disabled = !thinking;
    obj16.onPress = onToggleThinking;
    const obj18 = { line: thinkingLabelTextResult, rotating: tmp22, immediate: flag, retrying: tmp24 };
    obj16.children = closure_8(ThinkingIndicator, obj18);
    tmp20Result6 = closure_8(tmp2(6933).PressableOpacity, obj16);
  }
  if (thinking) {
    retrySpokenLineResult = thinkingLabelTextResult;
  }
  const tmp2Result4 = projectId(19474);
}
