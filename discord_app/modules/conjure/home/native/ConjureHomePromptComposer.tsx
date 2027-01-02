// discord_app/modules/conjure/home/native/ConjureHomePromptComposer.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import mergeProps from "../../../../design/utils/native/mergeProps.native.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import ConjureEffortPicker from "../../model_settings/native/ConjureEffortPicker.tsx";
import ConjureLandingModelChoices from "../../create/ConjureLandingModelChoices.tsx";
import conjureTarget from "../../create/conjureTarget.tsx";
import useConjureProjects from "../../projects/useConjureProjects.tsx";
import pickAndImportConjureProject from "../../archive/native/pickAndImportConjureProject.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  composerAccessory: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: nativeDefault.space.PX_8,
  },
  effortButton: null,
};
let size = {
  width: nativeDefault.space.PX_32,
  height: nativeDefault.space.PX_32,
  marginHorizontal: 0,
  borderRadius: nativeDefault.radii.sm,
};
obj2.effortButton = size;
let closure_9 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/home/native/ConjureHomePromptComposer.tsx");

export default function ConjureHomePromptComposer(target) {
  target = target.target;
  _require = target;
  ({ guilds, onTargetRequired } = target);
  ({ modelSettings, onChangeModelSettings, onCreated } = target);
  let flag = target.clearable;
  ({ onChangeTarget, targetPlaceholder, placeholder, initialPrompt } = target);
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = target.disabled;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let flag3 = target.composerReady;
  if (flag3 === undefined) {
    flag3 = true;
  }
  let focusRequest = target.focusRequest;
  if (focusRequest === undefined) {
    focusRequest = null;
  }
  const onSendingChange = target.onSendingChange;
  let ref;
  modelSettings = undefined;
  onChangeModelSettings = undefined;
  let first;
  closure_10 = undefined;
  closure_11 = undefined;
  let callback3;
  target = undefined;
  let sending;
  let handleSend;
  let callback5;
  let tmp2 = first();
  ref = ref.useRef(null);
  items = [ref];
  const memo = ref.useMemo(() => mergeProps.mergeRefs(closure_6, ref), items);
  [tmp6, tmp7] = onSendingChange(ref.useState(null), 2);
  if (null != onChangeModelSettings) {
    if (modelSettings == null) {
      modelSettings = null;
    }
  }
  modelSettings = tmp6;
  if (onChangeModelSettings == null) {
    onChangeModelSettings = tmp7;
  }
  onTargetRequired(onCreated[10])();
  const items1 = [tmp6, onChangeModelSettings];
  const callback = obj.useCallback(() => {
    const obj2 = { key: ConjureEffortPicker.CONJURE_EFFORT_PICKER_SHEET_KEY, stackingBehavior: "stack", content: null };
    let CONJURE_DEFAULT_TIER_SETTINGS = modelSettings;
    if (modelSettings == null) {
      CONJURE_DEFAULT_TIER_SETTINGS = ConjureLandingModelChoices.CONJURE_DEFAULT_TIER_SETTINGS;
    }
    obj2.content = metroImportDefault(ConjureEffortPicker.ConjureEffortPickerSheet, {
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
  const tmp4Result = onSendingChange(ref.useState(false), 2);
  first = tmp4Result[0];
  closure_10 = tmp4Result[1];
  closure_11 = obj.useRef(false);
  ref.useRef(true);
  const effect = obj.useEffect(() => {
    closure_12.current = true;
    return () => {
      ref2.current = false;
    };
  }, []);
  callback3 = obj.useCallback((arg0) => {
    if (ref2.current) {
      closure_10(arg0);
    }
  }, []);
  let tmp18 = null;
  if (null != target) {
    tmp18 = null;
    if (target !== require("conjureTarget").CONJURE_TARGET_USER) {
      tmp18 = target;
    }
  }
  target = tmp18;
  const tmp20 = onTargetRequired(onCreated[14])({
    guildId: tmp18,
    modelSettings: tmp6,
    onCreated,
    onResetComposer: callback1,
    onRestoreComposer: callback2,
    composerReady: flag3,
  });
  sending = tmp20.sending;
  handleSend = tmp20.handleSend;
  const items2 = [handleSend, onTargetRequired, target];
  const callback4 = obj.useCallback((arg0, arg1) => {
    if (null == closure_0) {
      if (onTargetRequired != null) {
        tmp5();
      }
      let resolved = Promise.resolve(false);
    } else {
      resolved = handleSend(arg0, arg1);
    }
    return resolved;
  }, items2);
  _require = flag2(function* (arg0) {
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp8 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "Icon", done: null };
      }
    } else {
      try {
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_129_0 = undefined;
            if (!sending) {
              if (!closure_3) {
                if (!ref.current) {
                  if (null == closure_0) {
                    if (tmp6 != null) {
                      tmp6();
                    }
                    c6 = 3;
                    return { value: false, done: true };
                  } else {
                    ref.current = true;
                    c4 = 2;
                    c5 = 3;
                    c6 = 1;
                    const obj4 = { value: tmp42(), done: false };
                    return obj4;
                  }
                }
              }
            }
            c6 = 3;
            return { value: false, done: true };
          }
        } else if (1 === tmp9) {
          c4 = 0;
          ref.current = false;
          throw closure_3;
        } else if (2 === tmp9) {
          c4 = 0;
          ref.current = false;
          c6 = 3;
          return { value: false, done: true };
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          ref.current = false;
          c6 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          closure_129_0 = value;
          let flag = null != closure_129_0;
          if (flag) {
            flag = true;
            if (ref2.current) {
              tmp4(closure_129_0);
              flag = true;
            }
          }
          c4 = 0;
          ref.current = false;
          c6 = 3;
          const obj = { value: flag, done: true };
          return obj;
        }
      } catch (tmp34) {
        closure_3 = tmp34;
        if (tmp5 === c4) {
          c6 = tmp3;
          throw tmp34;
        } else if (tmp2 === tmp36) {
          c5 = tmp2;
        } else {
          c5 = tmp;
        }
      }
    }
  });
  const items3 = [flag2, onCreated, onTargetRequired, sending, target];
  callback5 = obj.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items3);
  const items4 = [tmp6, callback5, tmp18, callback3];
  const items5 = [tmp6, callback5, tmp18, callback3];
  const callback6 = obj.useCallback(() => {
    callback5(() => onTargetRequired(onCreated[15])({ guildId, modelSettings, onImporting }));
  }, items4);
  let tmp25 = sending;
  const callback7 = obj.useCallback(
    (file) =>
      callback5(() =>
        pickAndImportConjureProject.importPickedConjureArchiveFile({
          guildId: target,
          modelSettings,
          file,
          onImporting: callback3,
        }),
      ),
    items5,
  );
  if (!sending) {
    tmp25 = first;
  }
  if (!tmp25) {
    tmp25 = flag2;
  }
  const items6 = [first, onSendingChange, sending];
  const effect1 = obj.useEffect(() => {
    if (onSendingChange != null) {
      let tmp2 = sending;
      if (!sending) {
        tmp2 = first;
      }
      tmp(tmp2);
    }
  }, items6);
  let someResult = null == target;
  if (!someResult) {
    someResult = target === require("conjureTarget").CONJURE_TARGET_USER;
  }
  if (!someResult) {
    someResult = guilds.some((id) => id.id === closure_0);
  }
  let obj2 = {
    projectId: null,
    canSend: true,
    running: false,
    onImport: null,
    onImportHeldFile: null,
    onSendFiles: null,
    sending: null,
    focusRequest: null,
    onFocusChange: null,
    ref: null,
    placeholder: null,
    initialPrompt: null,
    clearable: null,
    stackedAccessory: null,
  };
  const tmp5 = onSendingChange(ref.useState(null), 2);
  obj2.projectId = require("ConjureHomeTypes").CONJURE_HOME_DRAFT_KEY;
  obj2.onImport = callback6;
  obj2.onImportHeldFile = callback7;
  obj2.onSendFiles = callback4;
  obj2.sending = tmp25;
  obj2.focusRequest = focusRequest;
  obj2.onFocusChange = target.onFocusChange;
  obj2.ref = memo;
  obj2.placeholder = placeholder;
  obj2.initialPrompt = initialPrompt;
  obj2.clearable = flag;
  let obj3 = { style: tmp2.composerAccessory, children: null };
  if (someResult) {
    let obj4 = { target, guilds, onChange: onChangeTarget, placeholder: targetPlaceholder };
    let tmp29Result = tmp29(tmp8(tmp9[18]), obj4);
  } else {
    tmp29Result = tmp29(tmp33, {});
  }
  const items7 = [tmp29Result];
  let obj5 = { style: tmp2.effortButton, IconComponent: null, onPress: null, disabled: null, accessibilityLabel: null };
  const tmp32 = onChangeModelSettings;
  const tmp8Result = onTargetRequired(onCreated[16]);
  obj5.IconComponent = require("FiltersHorizontalIcon").FiltersHorizontalIcon;
  obj5.onPress = callback;
  obj5.disabled = tmp25;
  const intl = tmp31(tmp9[21]).intl;
  obj5.accessibilityLabel = intl.string(onTargetRequired(onCreated[22])["k2JN/p"]);
  items7[1] = modelSettings(onTargetRequired(onCreated[19]), obj5);
  obj3.children = items7;
  obj2.stackedAccessory = tmp32(ref, obj3);
  return modelSettings(tmp8Result, obj2);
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
