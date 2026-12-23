// discord_app/modules/conjure/home/native/ConjureWorkVibeyardLinkSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import toastUtils from "../../../../design/mana/components/Toast/toastUtils.native.tsx";
import conjurePublishFailure from "../../publish/conjurePublishFailure.tsx";
import ConjurePublishBlockedSheetDefault from "../../publish/native/ConjurePublishBlockedSheet.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;

require = fn;
function showLinkFailure(message) {
  const obj = conjurePublishFailure;
  const result = obj.showConjurePublishFailure(
    {
      showPublishBlocked: ConjurePublishBlockedSheetDefault,
      showError(text) {
        return toastUtils.showToast({ text, variant: "critical" });
      },
    },
    message,
  );
}
class ConjureWorkVibeyardLinkSheet {
  constructor(arg0) {
    guildId = global.guildId;
    onOpenProject = global.onOpenProject;
    closure_2 = undefined;
    closure_3 = undefined;
    closure_4 = undefined;
    closure_5 = undefined;
    closure_6 = undefined;
    closure_7 = undefined;
    closure_8 = undefined;
    tmp = closure_10();
    tmp2 = closure_4(closure_5.useState(""), 2);
    str = tmp2[0];
    closure_2 = str;
    closure_3 = tmp2[1];
    tmp3 = closure_4(closure_5.useState(null), 2);
    [tmp4, closure_4] = tmp3;
    tmp5 = closure_4(closure_5.useState(false), 2);
    [tmp6, closure_5] = tmp5;
    closure_6 = closure_5.useRef(false);
    closure_7 = closure_5.useRef(false);
    effect = closure_5.useEffect(() => {
      closure_7.current = true;
      return () => {
        ref.current = false;
      };
    }, []);
    items = [];
    items[0] = onOpenProject;
    callback = closure_5.useCallback((arg0) => {
      closure_3(arg0);
      _undefined(null);
    }, []);
    callback1 = closure_5.useCallback((arg0) => {
      if (ref.current) {
        ActionSheetActionCreatorsDefault.hideActionSheet(ConjureWorkVibeyardLinkSheet);
        onOpenProject(arg0);
      }
    }, items);
    closure_8 = callback1;
    items1 = [, ,];
    items1[0] = callback1;
    items1[1] = guildId;
    items1[2] = str;
    callback2 = closure_5.useCallback(
      closure_3(async () => {
        if (v32 === 2) {
          v32 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp7 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj5 = { value, done: true };
            return obj5;
          } else {
            return { value: "JSON", done: null };
          }
        } else {
          try {
            v32 = 2;
            if (0 === v3) {
              if (arg0 === 1) {
                v32 = 3;
                throw value;
              } else if (arg0 === 2) {
                v32 = 3;
                const obj6 = { value, done: true };
                return obj6;
              } else {
                guildId = tmp8;
                closure_128_0 = undefined;
                let projectId;
                let openedOnApproval;
                if (!ref.current) {
                  const result = guildId(tmp82[11]).parseConjureVibeyardLinkInput(str);
                  if (result.ok) {
                    ref.current = true;
                    v32(true);
                    v3(null);
                    c3 = 2;
                    const obj7 = {
                      guildId,
                      externalAppName: null,
                      projectName: null,
                      onApprovalRequired: null,
                      onLinked: null,
                      onLateFailure: null,
                    };
                    ({ normalizedInput: obj4.externalAppName, suggestedProjectName: obj4.projectName } = result);
                    obj7.onApprovalRequired = callback1;
                    obj7.onLinked = function onLinked() {
                      const obj2 = { text: null };
                      const intl = closure_1_0(1114).intl;
                      obj2.text = intl.string(closure_1_1(4499).HskzlW);
                      return closure_1_0(6117).showToast(obj2);
                    };
                    obj7.onLateFailure = onLateFailure;
                    v3 = 3;
                    v32 = 1;
                    const obj11 = { value: tmp4(tmp82[12])(obj7), done: false };
                    return obj11;
                  } else {
                    v3(guildId(tmp82[11]).conjureVibeyardLinkErrorMessage(result.reason));
                    const obj3 = guildId(tmp82[11]);
                  }
                  let obj2 = guildId(tmp82[11]);
                }
                v32 = 3;
              }
            } else if (1 !== tmp8) {
              if (2 === tmp8) {
                c3 = 1;
                closure_128_3 = tmp82;
                if (closure_129_7.current) {
                  const _Error = Error;
                  if (closure_128_3 instanceof Error) {
                    let message = closure_128_3.message;
                  } else {
                    let intl = guildId(tmp82[13]).intl;
                    message = intl.string(tmp4(tmp82[14]).gMWZeG);
                  }
                  closure_129_4(message);
                } else {
                  onLateFailure(closure_128_3);
                }
              } else if (arg0 === 1) {
                v32 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                closure_129_6.current = false;
                if (closure_129_7.current) {
                  closure_129_5(false);
                }
                v32 = 3;
                const obj = { value, done: true };
                return obj;
              } else {
                closure_128_0 = value;
                projectId = closure_128_0.projectId;
                openedOnApproval = closure_128_0.openedOnApproval;
                if (closure_129_7.current) {
                  closure_129_3("");
                  if (!openedOnApproval) {
                    closure_129_8(projectId);
                  }
                }
                c3 = 1;
              }
              c3 = 0;
              closure_129_6.current = false;
              if (closure_129_7.current) {
                closure_129_5(false);
              }
            }
            c3 = 0;
            closure_129_6.current = false;
            if (closure_129_7.current) {
              closure_129_5(false);
            }
            throw tmp82;
          } catch (tmp82) {
            if (tmp5 === c3) {
              v32 = tmp3;
              throw tmp82;
            } else if (tmp2 === tmp84) {
              v3 = tmp2;
            } else {
              v3 = tmp;
            }
          }
        }
      }),
      items1,
    );
    tmp11 = closure_7;
    tmp12 = guildId;
    tmp13 = closure_2;
    obj = { header: null, children: null };
    obj1 = { title: null };
    intl = guildId(closure_2[13]).intl;
    tmp14 = onOpenProject;
    obj1.title = intl.string(onOpenProject(closure_2[14]).pUwtr2);
    obj.header = closure_7(guildId(closure_2[16]).BottomSheetTitleHeader, obj1);
    obj6 = { style: tmp.content, children: null };
    tmp15 = closure_8;
    tmp16 = closure_6;
    obj7 = {
      accessibilityLabel: null,
      placeholder: null,
      value: null,
      onChange: null,
      errorMessage: null,
      maxLength: null,
      autoCapitalize: "none",
      autoCorrect: false,
      autoComplete: "off",
      keyboardType: "url",
      returnKeyType: "done",
      onSubmitEditing: null,
      disabled: null,
      autoFocus: true,
    };
    intl2 = guildId(closure_2[13]).intl;
    obj7.accessibilityLabel = intl2.string(onOpenProject(closure_2[14]).Ri5Lql);
    intl3 = guildId(closure_2[13]).intl;
    obj7.placeholder = intl3.string(onOpenProject(closure_2[14])["ssf0/8"]);
    obj7.value = str;
    obj7.onChange = callback;
    obj7.errorMessage = tmp4;
    obj7.maxLength = tmp12(tmp13[11]).CONJURE_EXTERNAL_APP_NAME_MAX_LENGTH;
    obj7.onSubmitEditing = callback2;
    obj7.disabled = tmp6;
    items2 = [,];
    items2[0] = tmp11(guildId(closure_2[17]).TextInput, obj7);
    obj8 = { variant: "primary", size: "md", text: null, loading: null, disabled: null, onPress: null };
    intl4 = tmp12(tmp13[13]).intl;
    obj8.text = intl4.string(tmp14(tmp13[14]).jIDeOT);
    obj8.loading = tmp6;
    if (!tmp6) {
      tmp6 = "" === str.trim();
    }
    obj8.disabled = tmp6;
    obj8.onPress = callback2;
    items2[1] = tmp11(tmp12(tmp13[18]).Button, obj8);
    obj6.children = items2;
    obj.children = tmp15(tmp16, obj6);
    return tmp11(guildId(closure_2[15]).ActionSheet, obj);
  }
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const ConjureWorkVibeyardLinkSheet = "ConjureWorkVibeyardLinkSheet";
const createStyles = fn(5398);
let obj2 = { content: { gap: nativeDefault.space.PX_16 } };
const refs = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/home/native/ConjureWorkVibeyardLinkSheet.tsx");

export const CONJURE_WORK_VIBEYARD_LINK_SHEET_KEY = "ConjureWorkVibeyardLinkSheet";
export { ConjureWorkVibeyardLinkSheet };
export function showConjureWorkVibeyardLinkSheet(arg0) {
  ({ guildId, onOpenProject } = arg0);
  const obj = ActionSheetActionCreators;
  obj.showActionSheet({
    key: ConjureWorkVibeyardLinkSheet,
    content: metroImportDefault(ConjureWorkVibeyardLinkSheet, { guildId, onOpenProject }),
  });
}
