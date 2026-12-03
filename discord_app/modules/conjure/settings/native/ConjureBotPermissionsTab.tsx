// discord_app/modules/conjure/settings/native/ConjureBotPermissionsTab.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef4356 from "../../intl/ConjureUntranslated.messages.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5154);
const obj2 = { container: { gap: nativeDefault.space.PX_12 } };
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/settings/native/ConjureBotPermissionsTab.tsx");

export default function ConjureBotPermissionsTab(permissions) {
  permissions = permissions.permissions;
  ({ settings, canChange } = permissions);
  ({ changing: importDefault, setAllowed: dependencyMap } = permissions);
  ({ serverName, failed } = permissions);
  let obj = { style: closure_6().container, children: null };
  let intl = canChange(1112).intl;
  const tmp7 = _modDef4356;
  if (canChange) {
    let SbFbob = tmp7.SbFbob;
    let tmp9 = importDefault;
  } else {
    SbFbob = tmp7["4gdNQL"];
    tmp9 = importDefault;
  }
  items = [
    closure_4(canChange(5672).Text, {
      variant: "body-sm/normal",
      color: "text-subtle",
      children: intl.formatToPlainString(SbFbob, { server: serverName }),
    }),
    ,
  ];
  if (0 === settings.length) {
    const obj3 = { variant: "body-sm/normal", color: "text-muted", children: null };
    let intl2 = canChange(1112).intl;
    obj3.children = intl2.string(tmp9(4356)["5z/H7v"]);
    let tmp3Result = closure_4(canChange(5672).Text, obj3);
  } else {
    const obj4 = {
      hasIcons: false,
      children: settings.map((label) => {
        const obj = { label: label.name, subLabel: null, value: null, disabled: null, onValueChange: null };
        if (label) {
          if (!label.held) {
            const intl = canChange(dependencyMap[6]).intl;
            let stringResult = intl.string(canChange(dependencyMap[6]).t.nOtPMM);
          }
          obj.subLabel = stringResult;
          obj.value = label.allowed;
          let tmp9 = !tmp5;
          if (tmp5) {
            tmp9 = !label.held;
          }
          if (!tmp9) {
            tmp9 = null != closure_1;
          }
          obj.disabled = tmp9;
          obj.onValueChange = function onValueChange(arg0) {
            return dependencyMap(label.permission, arg0);
          };
          return closure_1_4(tmp4, obj, label.permission);
        }
        let stringResult1;
        if (!label.requested) {
          const intl2 = canChange(dependencyMap[6]).intl;
          stringResult1 = intl2.string(_modDef4356["Y1cUP+"]);
        }
        stringResult = stringResult1;
      }),
    };
    tmp3Result = closure_4(canChange(6850).TableRowGroup, obj4);
  }
  items[1] = tmp3Result;
  let tmp3Result2 = null;
  if (failed) {
    const obj5 = { accessibilityRole: "alert", children: null };
    const obj6 = { variant: "body-sm/normal", color: "text-feedback-critical", children: null };
    const intl3 = canChange(1112).intl;
    obj6.children = intl3.string(tmp9(4356)["e/Ront"]);
    obj5.children = closure_4(canChange(5672).Text, obj6);
    tmp3Result2 = closure_4(View, obj5);
  }
  items[2] = tmp3Result2;
  obj.children = items;
  return closure_5(View, obj);
}
