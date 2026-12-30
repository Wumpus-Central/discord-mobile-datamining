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
  ({ guilds, modelSettings, onChangeModelSettings, disabled } = target);
  ({ onChangeTarget, onCreated, placeholder } = target);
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
  modelSettings = undefined;
  onChangeModelSettings = undefined;
  let sending;
  _slicedToArray = modelSettings.useRef(null);
  items = [target.ref];
  const memo = modelSettings.useMemo(() => mergeProps.mergeRefs(closure_3, ref), items);
  const tmp2 = closure_8();
  [tmp5, tmp6] = modelSettings.useState(null);
  if (null != onChangeModelSettings) {
    if (modelSettings == null) {
      modelSettings = null;
    }
  }
  modelSettings = tmp5;
  if (onChangeModelSettings == null) {
    onChangeModelSettings = tmp6;
  }
  onSendingChange(target.ref[9])();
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
  const callback2 = obj.useCallback((arg0, arg1, arg2) => {
    let flag = null != ref.current;
    if (flag) {
      const current = tmp.current;
      current.restore(arg0, arg1, arg2);
      flag = true;
    }
    return flag;
  }, []);
  let tmp14 = null;
  if (target !== target(target.ref[6]).CONJURE_TARGET_USER) {
    tmp14 = target;
  }
  const tmp15 = onSendingChange(target.ref[13])({
    guildId: tmp14,
    modelSettings: tmp5,
    onCreated,
    onResetComposer: callback1,
    onRestoreComposer: callback2,
    composerReady: flag,
  });
  sending = tmp15.sending;
  const items2 = [onSendingChange, sending];
  const effect = obj.useEffect(() => {
    if (onSendingChange != null) {
      tmp(sending);
    }
  }, items2);
  if (!sending) {
    sending = disabled;
  }
  const tmp4 = _slicedToArray(modelSettings.useState(null), 2);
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
  const tmp17 = target === target(target.ref[6]).CONJURE_TARGET_USER || guilds.some((id) => id.id === target);
  obj2.projectId = target(target.ref[15]).CONJURE_HOME_DRAFT_KEY;
  obj2.onSendFiles = tmp15.handleSend;
  obj2.sending = sending;
  obj2.focusRequest = focusRequest;
  obj2.onFocusChange = target.onFocusChange;
  obj2.ref = memo;
  obj2.placeholder = placeholder;
  let obj3 = { style: tmp2.composerAccessory, children: null };
  if (tmp17) {
    const obj4 = { target, guilds, onChange: onChangeTarget };
    let tmp18Result = tmp18(tmp7(tmp8[16]), obj4);
  } else {
    tmp18Result = tmp18(tmp21, {});
  }
  const items3 = [tmp18Result];
  const obj5 = { IconComponent: null, onPress: null, disabled: null, accessibilityLabel: null };
  const tmp7Result = onSendingChange(target.ref[14]);
  obj5.IconComponent = target(target.ref[18]).FiltersHorizontalIcon;
  obj5.onPress = callback;
  obj5.disabled = sending;
  const intl = tmp13(tmp8[19]).intl;
  obj5.accessibilityLabel = intl.string(onSendingChange(target.ref[20])["k2JN/p"]);
  items3[1] = sending(onSendingChange(target.ref[17]), obj5);
  obj3.children = items3;
  obj2.stackedAccessory = closure_7(onChangeModelSettings, obj3);
  return sending(tmp7Result, obj2);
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
