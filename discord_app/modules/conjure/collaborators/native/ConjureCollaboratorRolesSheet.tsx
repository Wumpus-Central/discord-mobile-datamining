// discord_app/modules/conjure/collaborators/native/ConjureCollaboratorRolesSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;

require = fn;
function ConjureCollaboratorRolesSheet(guildId) {
  ({ initialSelectedRoleIds: require, onSave } = guildId);
  let conjureGuildRoles;
  let first;
  noop = undefined;
  const tmp = closure_9();
  conjureGuildRoles = require("conjureGuildPickerSources").useConjureGuildRoles(guildId.guildId);
  const tmp5 = first(
    noop.useState(() => new Set(require)),
    2,
  );
  first = tmp5[0];
  noop = tmp5[1];
  let obj = require("conjureGuildPickerSources");
  [str, tmp8] = first(noop.useState(""), 2);
  const trimmed = str.trim();
  let toLocaleLowerCaseResult = trimmed.toLocaleLowerCase();
  c5 = toLocaleLowerCaseResult;
  items = [toLocaleLowerCaseResult, conjureGuildRoles];
  const memo = noop.useMemo(() => {
    if ("" === c5) {
      let found = conjureGuildRoles;
    } else {
      found = conjureGuildRoles.filter((id) => {
        let hasItem = id.id === closure_1_5;
        if (!hasItem) {
          const name = id.name;
          hasItem = name.toLocaleLowerCase().includes(tmp);
          const toLocaleLowerCaseResult = name.toLocaleLowerCase();
        }
        return hasItem;
      });
    }
    return found;
  }, items);
  closure_6 = noop.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    closure_4((size) => {
      if (closure_1) {
        if (size.size >= require("ConjureProjectTypes").MAX_PROJECT_COLLABORATOR_ROLES) {
          return size;
        }
      }
      set = new Set(size);
      if (closure_1) {
        set.add(closure_0);
      } else {
        set.delete(closure_0);
      }
      return set;
    });
  }, []);
  const items1 = [onSave, first];
  const callback = noop.useCallback(() => {
    items = [...first];
    onSave(items);
    ActionSheetActionCreatorsDefault.hideActionSheet(ConjureCollaboratorRolesSheet);
  }, items1);
  const obj2 = {
    startExpanded: true,
    keyboardShouldPersistTaps: "handled",
    dismissAccessibilityLabel: null,
    header: null,
    children: null,
  };
  let intl = require("util").intl;
  obj2.dismissAccessibilityLabel = intl.string(onSave(conjureGuildRoles[11]).un99lK);
  let obj3 = { title: null, subtitle: null, trailing: null };
  const intl2 = require("util").intl;
  obj3.title = intl2.string(onSave(conjureGuildRoles[11])["pO3+p5"]);
  const intl3 = require("util").intl;
  const tmp7 = first(noop.useState(""), 2);
  obj3.subtitle = intl3.formatToPlainString(onSave(conjureGuildRoles[11]).g5I05P, {
    count: first.size,
    max: require("ConjureProjectTypes").MAX_PROJECT_COLLABORATOR_ROLES,
  });
  const obj5 = { label: null, onPress: null };
  const intl4 = require("util").intl;
  obj5.label = intl4.string(require("util").t.i4jeWR);
  obj5.onPress = callback;
  obj3.trailing = closure_6(require("ActionSheetHeaderPressableText").ActionSheetHeaderPressableText, obj5);
  obj2.header = closure_6(require("BottomSheetTitleHeader").BottomSheetTitleHeader, obj3);
  const obj6 = { size: "md", round: true, grow: false, accessibilityLabel: null, placeholder: null, onChange: null };
  const intl5 = require("util").intl;
  obj6.accessibilityLabel = intl5.string(require("util").t.Sojqsr);
  const intl6 = require("util").intl;
  obj6.placeholder = intl6.string(require("util").t.Sojqsr);
  obj6.onChange = tmp8;
  const items2 = [closure_6(require("Search/SearchBar").SearchBar, obj6)];
  if (0 === memo.length) {
    const obj7 = { style: tmp.roleListEmpty, children: null };
    const obj8 = { variant: "body-md/normal", color: "text-muted", children: null };
    const intl7 = require("util").intl;
    obj8.children = intl7.string(require("util").t.V6nAfF);
    obj7.children = tmp12(require("Text/Text").Text, obj8);
    let tmp12Result = tmp12(c5, obj7);
  } else {
    const obj9 = {
      hasIcons: false,
      children: memo.map((id) => {
        const hasItem = first.has(id.id);
        let tmp3 = !hasItem;
        if (!hasItem) {
          tmp3 = first.size >= require("ConjureProjectTypes").MAX_PROJECT_COLLABORATOR_ROLES;
        }
        const obj = {
          label: closure_6(onSave(conjureGuildRoles[18]), { role: id, children: id.name }),
          checked: hasItem,
          disabled: tmp3,
          accessibilityHint: null,
          onPress: null,
        };
        let formatToPlainStringResult;
        if (tmp3) {
          const intl = require("util").intl;
          const obj3 = { max: require("ConjureProjectTypes").MAX_PROJECT_COLLABORATOR_ROLES };
          formatToPlainStringResult = intl.formatToPlainString(onSave(conjureGuildRoles[11])["dH7+/Z"], obj3);
        }
        obj.accessibilityHint = formatToPlainStringResult;
        obj.onPress = function onPress(arg0) {
          return closure_6(id.id, arg0);
        };
        return closure_6(require("TableCheckboxRow").TableCheckboxRow, obj, id.id);
      }),
    };
    tmp12Result = tmp12(require("TableRowGroup").TableRowGroup, obj9);
  }
  items2[1] = tmp12Result;
  obj2.children = items2;
  return closure_7(require("ActionSheet").ActionSheet, obj2);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
ConjureCollaboratorRolesSheet = "ConjureCollaboratorRolesSheet";
const createStyles = fn(5310);
let obj2 = { roleListEmpty: { alignItems: "center", paddingVertical: nativeDefault.space.PX_24 } };
let closure_9 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/collaborators/native/ConjureCollaboratorRolesSheet.tsx");

export default function showConjureCollaboratorRolesSheet(arg0) {
  const obj2 = { content: null, key: null, stackingBehavior: "stack" };
  const merged = Object.assign(arg0);
  obj2.content = timestampProducer(ConjureCollaboratorRolesSheet, {});
  obj2.key = ConjureCollaboratorRolesSheet;
  ActionSheetActionCreators.showActionSheet(obj2);
}
