// === Module 14004: ConjureSharingModeSheet ===

// Module 14004 (ConjureSharingModeSheet)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import TableRadioGroup from "TableRadioGroup" /* 7010 */;
import BottomSheetTitleHeader from "BottomSheetTitleHeader" /* 7716 */;
import ActionSheet from "ActionSheet" /* 7773 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const ConjureSharingModeSheet = "ConjureSharingModeSheet";
let obj = { collaborators: fn(6884).LockIcon, link: fn(6031).LinkIcon, public: fn(9296).GlobeEarthIcon };
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/share/native/ConjureSharingModeSheet.tsx");

export default function ConjureSharingModeSheet(onChange) {
  ({ options, value } = onChange);
  require = value;
  onChange = onChange.onChange;
  let title = onChange.title;
  items = [onChange, value];
  const callback = noop.useCallback((arg0) => {
    ActionSheetActionCreatorsDefault.hideActionSheet(ConjureSharingModeSheet);
    if (arg0 !== value) {
      onChange(arg0);
    }
  }, items);
  if (title == null) {
    const intl = tmp3(1113).intl;
    title = intl.string(onChange(4443).SOmT0e);
  }
  obj = {
    header: jsx(BottomSheetTitleHeader.BottomSheetTitleHeader, { title }),
    children: jsx(TableRadioGroup.TableRadioGroup, {
      value,
      onChange: callback,
      hasIcons: true,
      children: options.map((value) => {
        obj = { value: value.value, icon: jsx(value(6933).TableRowIcon, { IconComponent: dependencyMap[value.value] }), label: null, subLabel: null };
        ({ label: obj.label, description: obj.subLabel } = value);
        return jsx(value(7013).TableRadioRow, { value: value.value, icon: jsx(value(6933).TableRowIcon, { IconComponent: dependencyMap[value.value] }), label: null, subLabel: null }, value.value);
      })
    })
  };
  return jsx(ActionSheet.ActionSheet, {
    header: jsx(BottomSheetTitleHeader.BottomSheetTitleHeader, { title }),
    children: jsx(TableRadioGroup.TableRadioGroup, {
      value,
      onChange: callback,
      hasIcons: true,
      children: options.map((value) => {
        obj = { value: value.value, icon: jsx(value(6933).TableRowIcon, { IconComponent: dependencyMap[value.value] }), label: null, subLabel: null };
        ({ label: obj.label, description: obj.subLabel } = value);
        return jsx(value(7013).TableRadioRow, { value: value.value, icon: jsx(value(6933).TableRowIcon, { IconComponent: dependencyMap[value.value] }), label: null, subLabel: null }, value.value);
      })
    })
  });
};
export const CONJURE_SHARING_MODE_SHEET_KEY = "ConjureSharingModeSheet";