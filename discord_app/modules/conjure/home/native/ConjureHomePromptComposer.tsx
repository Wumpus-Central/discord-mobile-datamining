// discord_app/modules/conjure/home/native/ConjureHomePromptComposer.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import mergeProps from "../../../../design/utils/native/mergeProps.native.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import ConjureEffortPicker from "../../model_settings/native/ConjureEffortPicker.tsx";
import ConjureLandingModelChoices from "../../create/ConjureLandingModelChoices.tsx";
import conjureTarget from "../../create/conjureTarget.tsx";
import useConjureProjects from "../../projects/useConjureProjects.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  composerAccessory: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: nativeDefault.space.PX_8,
  },
};
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/home/native/ConjureHomePromptComposer.tsx");

export default function ConjureHomePromptComposer(target) {
  target = target.target;
  ({ guilds, onTargetRequired } = target);
  ({ modelSettings, onChangeModelSettings, disabled } = target);
  ({ onChangeTarget, targetPlaceholder, composePrompt, onCreated, placeholder } = target);
  if (disabled === undefined) {
    disabled = false;
  }
  let flag = target.composerReady;
  if (flag === undefined) {
    flag = true;
  }
  let focusRequest = target.focusRequest;
  if (focusRequest === undefined) {
    focusRequest = null;
  }
  const onSendingChange = target.onSendingChange;
  const ref = target.ref;
  noop = undefined;
  modelSettings = undefined;
  onChangeModelSettings = undefined;
  let sending;
  let handleSend;
  noop = noop.useRef(null);
  items = [ref];
  const memo = noop.useMemo(() => mergeProps.mergeRefs(closure_4, ref), items);
  const tmp2 = handleSend();
  [tmp5, tmp6] = ref(noop.useState(null), 2);
  if (null != onChangeModelSettings) {
    if (modelSettings == null) {
      modelSettings = null;
    }
  }
  modelSettings = tmp5;
  if (onChangeModelSettings == null) {
    onChangeModelSettings = tmp6;
  }
  onTargetRequired(onSendingChange[9])();
  const items1 = [tmp5, onChangeModelSettings];
  const callback = obj.useCallback(() => {
    const obj2 = { key: ConjureEffortPicker.CONJURE_EFFORT_PICKER_SHEET_KEY, stackingBehavior: "stack", content: null };
    let CONJURE_DEFAULT_TIER_SETTINGS = modelSettings;
    if (modelSettings == null) {
      CONJURE_DEFAULT_TIER_SETTINGS = ConjureLandingModelChoices.CONJURE_DEFAULT_TIER_SETTINGS;
    }
    obj2.content = timestampProducer(ConjureEffortPicker.ConjureEffortPickerSheet, {
      initialSettings: CONJURE_DEFAULT_TIER_SETTINGS,
      onChange: onChangeModelSettings,
    });
    ActionSheetActionCreators.showActionSheet(obj2);
    const obj3 = { initialSettings: CONJURE_DEFAULT_TIER_SETTINGS, onChange: onChangeModelSettings };
  }, items1);
  const callback1 = obj.useCallback(() => {
    const current = ref.current;
    let clearResult;
    if (current != null) {
      clearResult = current.clear();
    }
    return clearResult;
  }, []);
  let tmp13 = null;
  const callback2 = obj.useCallback((arg0, arg1, arg2) => {
    let flag = null != ref.current;
    if (flag) {
      const current = tmp.current;
      current.restore(arg0, arg1, arg2);
      flag = true;
    }
    return flag;
  }, []);
  if (null != target) {
    tmp13 = null;
    if (target !== target(tmp8[6]).CONJURE_TARGET_USER) {
      tmp13 = target;
    }
  }
  const tmp15 = onTargetRequired(onSendingChange[13])({
    guildId: tmp13,
    modelSettings: tmp5,
    composePrompt,
    onCreated,
    onResetComposer: callback1,
    onRestoreComposer: callback2,
    composerReady: flag,
  });
  sending = tmp15.sending;
  handleSend = tmp15.handleSend;
  const items2 = [handleSend, onTargetRequired, target];
  const items3 = [onSendingChange, sending];
  const callback3 = obj.useCallback((arg0, arg1) => {
    if (null == target) {
      if (onTargetRequired != null) {
        tmp5();
      }
      let resolved = Promise.resolve(false);
    } else {
      resolved = handleSend(arg0, arg1);
    }
    return resolved;
  }, items2);
  const effect = obj.useEffect(() => {
    if (onSendingChange != null) {
      tmp(sending);
    }
  }, items3);
  if (!sending) {
    sending = disabled;
  }
  let someResult = null == target;
  if (!someResult) {
    someResult = target === target(tmp8[6]).CONJURE_TARGET_USER;
  }
  if (!someResult) {
    someResult = guilds.some((id) => id.id === target);
  }
  let obj2 = {
    projectId: null,
    canSend: true,
    running: false,
    onSendFiles: null,
    sending: null,
    focusRequest: null,
    onFocusChange: null,
    ref: null,
    placeholder: null,
    stackedAccessory: null,
  };
  const tmp4 = ref(noop.useState(null), 2);
  obj2.projectId = target(onSendingChange[15]).CONJURE_HOME_DRAFT_KEY;
  obj2.onSendFiles = callback3;
  obj2.sending = sending;
  obj2.focusRequest = focusRequest;
  obj2.onFocusChange = target.onFocusChange;
  obj2.ref = memo;
  obj2.placeholder = placeholder;
  let obj3 = { style: tmp2.composerAccessory, children: null };
  if (someResult) {
    const obj4 = { target, guilds, onChange: onChangeTarget, placeholder: targetPlaceholder };
    let tmp20Result = tmp20(tmp7(tmp8[16]), obj4);
  } else {
    tmp20Result = tmp20(tmp24, {});
  }
  const items4 = [tmp20Result];
  const obj5 = { IconComponent: null, onPress: null, disabled: null, accessibilityLabel: null };
  const tmp23 = sending;
  const tmp7Result = onTargetRequired(onSendingChange[14]);
  obj5.IconComponent = target(onSendingChange[18]).FiltersHorizontalIcon;
  obj5.onPress = callback;
  obj5.disabled = sending;
  const intl = tmp22(tmp8[19]).intl;
  obj5.accessibilityLabel = intl.string(onTargetRequired(onSendingChange[20])["k2JN/p"]);
  items4[1] = onChangeModelSettings(onTargetRequired(onSendingChange[17]), obj5);
  obj3.children = items4;
  obj2.stackedAccessory = tmp23(modelSettings, obj3);
  return onChangeModelSettings(tmp7Result, obj2);
}
export function useConjureHomeTarget(ConjureHomeLanding) {
  const setTarget = _slicedToArray(noop.useState(conjureTarget.CONJURE_TARGET_USER), 2);
  const first = setTarget[0];
  const guilds = useConjureProjects.useConjureEligibleGuilds(ConjureHomeLanding);
  let target = first;
  if (first !== conjureTarget.CONJURE_TARGET_USER) {
    target = first;
    if (!guilds.some((id) => id.id === first)) {
      target = conjureTarget.CONJURE_TARGET_USER;
    }
  }
  return { target, setTarget: setTarget[1], guilds };
}
