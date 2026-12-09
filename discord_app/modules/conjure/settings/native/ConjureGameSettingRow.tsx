// discord_app/modules/conjure/settings/native/ConjureGameSettingRow.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef4345 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import ConjureGamePickerSheetDefault from "ConjureGamePickerSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5204);
let obj2 = { container: { gap: nativeDefault.space.PX_8 } };
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/settings/native/ConjureGameSettingRow.tsx");

export default function ConjureGameSettingRow(def) {
  def = def.def;
  ({ hint, shortLinks } = def);
  if (shortLinks === undefined) {
    shortLinks = false;
  }
  ({ value, pickingEmpty, disabled, onChange: importDefault, onPickingEmptyChange: dependencyMap } = def);
  let tmp = closure_6();
  closure_3 = def(19039).useConjureGameNameLookup();
  items = value;
  if (!Array.isArray(value)) {
    items = [];
  }
  let isArray = Array.isArray(value);
  if (isArray) {
    isArray = 0 === value.length;
  }
  if (isArray) {
    isArray = !pickingEmpty;
  }
  const tmp5 = def.key === def(19040).CONJURE_OVERLAY_GAMES_SETTING_KEY;
  const mapped = items.map((item) => {
    let tmp = closure_3(item);
    if (tmp == null) {
      tmp = item;
    }
    return tmp;
  });
  let joined = mapped.join(", ");
  let obj2 = { style: tmp.container, children: null };
  let tmp9 = null;
  if (tmp5) {
    const obj3 = { variant: "body-sm/normal", color: "text-default", children: null };
    const intl = tmp2(1113).intl;
    obj3.children = intl.string(_modDef4345.cqWCNY);
    tmp9 = items(tmp2(5725).Text, obj3);
  }
  const items1 = [tmp9, , ,];
  const obj4 = { label: def.label, subLabel: null, arrow: true, disabled: null, onPress: null };
  if ("" === joined) {
    const intl2 = tmp2(1113).intl;
    joined = intl2.string(_modDef4345["74Afoq"]);
  }
  obj4.subLabel = joined;
  obj4.disabled = disabled;
  obj4.onPress = function onPress() {
    const obj2 = {
      content: React4(ConjureGamePickerSheetDefault, {
        title: def.label,
        selected: items,
        onSubmit(arg0) {
          let tmp = 0 === arg0.length;
          if (tmp) {
            tmp = 0 === length.length;
          }
          if (!tmp) {
            closure_1_2(0 === arg0.length);
            closure_1_1(arg0);
          }
        },
      }),
      key: "ConjureGamePickerSheet",
      stackingBehavior: "stack",
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  };
  const items2 = [items(def(6817).TableRow, obj4)];
  const intl3 = tmp2(1113).intl;
  const tmp15 = _modDef4345;
  if (tmp5) {
    let dbuk9m = tmp15.dbuk9m;
    let tmp17 = importDefault;
  } else {
    dbuk9m = tmp15["4I6yiG"];
    tmp17 = importDefault;
  }
  const obj5 = { label: intl3.string(dbuk9m), accessibilityLabel: null, checked: null, disabled: null, onPress: null };
  let formatToPlainStringResult;
  if (!tmp5) {
    const intl4 = tmp2(1113).intl;
    const obj6 = { label: def.label };
    formatToPlainStringResult = intl4.formatToPlainString(tmp17(4345).W1dflN, obj6);
  }
  const obj7 = { hasIcons: false, children: null };
  obj5.accessibilityLabel = formatToPlainStringResult;
  obj5.checked = isArray;
  obj5.disabled = disabled;
  obj5.onPress = function onPress(arg0) {
    dependencyMap(!arg0);
    importDefault([]);
  };
  items2[1] = items(def(6816).TableCheckboxRow, obj5);
  obj7.children = items2;
  items1[1] = closure_5(def(6908).TableRowGroup, obj7);
  let tmp12Result = null;
  if (!tmp5) {
    tmp12Result = null;
    if (null != hint) {
      const obj8 = { text: hint, variant: "body-xs/normal", color: "text-muted", shortLinks };
      tmp12Result = tmp12(tmp17(19026), obj8);
    }
  }
  items1[2] = tmp12Result;
  let tmp12Result2 = null;
  if (pickingEmpty) {
    const obj9 = {
      variant: "body-xs/normal",
      color: "text-feedback-critical",
      accessibilityRole: "alert",
      children: null,
    };
    const intl5 = tmp2(1113).intl;
    obj9.children = intl5.string(tmp17(4345)["/++Pf+"]);
    tmp12Result2 = tmp12(tmp2(5725).Text, obj9);
  }
  items1[3] = tmp12Result2;
  obj2.children = items1;
  return closure_5(closure_3, obj2);
}
