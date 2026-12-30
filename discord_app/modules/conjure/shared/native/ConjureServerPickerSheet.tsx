// discord_app/modules/conjure/shared/native/ConjureServerPickerSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import GuildIcon from "../../../guild/native/GuildIcon.tsx";
import TableRadioGroup from "../../../../design/components/TableRow/native/TableRadioGroup.native.tsx";
import TableRadioRow from "../../../../design/components/TableRow/native/TableRadioRow.native.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const BottomSheetModal = tmp12(7162);
const Search_SearchBar = tmp12(7587);
const BottomSheetTitleHeader = tmp12(7818);
const ActionSheet = tmp12(7877);
require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, Fragment: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5398);
let obj2 = { scroll: { flex: 1, minHeight: 0 }, list: { paddingBottom: nativeDefault.space.PX_64 }, empty: null };
let obj3 = { paddingBottom: nativeDefault.space.PX_64 };
obj2.empty = { alignItems: "center", paddingVertical: nativeDefault.space.PX_24 };
let closure_9 = createStyles.createStyles(obj2);
const other = "other";
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/shared/native/ConjureServerPickerSheet.tsx");

export default function ConjureServerPickerSheet(selectedGuildId) {
  ({ sheetKey: require, title, guilds } = selectedGuildId);
  selectedGuildId = selectedGuildId.selectedGuildId;
  if (selectedGuildId === undefined) {
    selectedGuildId = null;
  }
  ({ onPick: dependencyMap, otherOption } = selectedGuildId);
  let str2;
  const tmp2 = closure_9();
  const tmp4 = otherOption(str2.useState(""), 2);
  str2 = "";
  if (guilds.length >= 6) {
    const trimmed = str.trim();
    str2 = trimmed.toLocaleLowerCase();
  }
  items = [guilds, str2];
  const memo = str2.useMemo(() => {
    if ("" === str2) {
      let found = guilds;
    } else {
      found = guilds.filter((name) => {
        name = name.name;
        return name.toLocaleLowerCase().includes(str2);
      });
    }
    return found;
  }, items);
  let tmp5 = null;
  if (null != otherOption) {
    const label = otherOption.label;
    tmp5 = null;
    if (toLocaleLowerCaseResult.includes(str2)) {
      tmp5 = otherOption;
    }
    toLocaleLowerCaseResult = label.toLocaleLowerCase();
  }
  if (0 === memo.length) {
    if (null == tmp5) {
      let obj2 = { style: tmp2.empty, children: null };
      const obj3 = { variant: "body-md/normal", color: "text-muted", children: null };
      const intl = util.intl;
      obj3.children = intl.string(util.t.V6nAfF);
      obj2.children = closure_6(Text_Text.Text, obj3);
      let tmp6Result = closure_6(View, obj2);
      let tmp6 = closure_6;
    }
    const obj4 = { scrollable: tmp3, keyboardShouldPersistTaps: "handled", header: null, children: null };
    const obj6 = { title };
    obj4.header = tmp6(BottomSheetTitleHeader.BottomSheetTitleHeader, obj6);
    let tmp18 = tmp6Result;
    if (tmp3) {
      const obj7 = { children: null };
      const obj8 = {
        size: "md",
        round: true,
        grow: false,
        accessibilityLabel: null,
        placeholder: null,
        onChange: null,
      };
      const intl2 = util.intl;
      obj8.accessibilityLabel = intl2.string(guilds(4499)["+g5NWE"]);
      const intl3 = util.intl;
      obj8.placeholder = intl3.string(guilds(4499)["+g5NWE"]);
      obj8.onChange = tmp4[1];
      const items1 = [tmp6(Search_SearchBar.SearchBar, obj8)];
      const obj9 = { style: null, contentContainerStyle: null, keyboardShouldPersistTaps: "handled", children: null };
      ({ scroll: obj12.style, list: obj12.contentContainerStyle } = tmp2);
      obj9.children = tmp6Result;
      items1[1] = tmp6(BottomSheetModal.BottomSheetScrollView, obj9);
      obj7.children = items1;
      tmp18 = closure_8(closure_7, obj7);
    }
    obj4.children = tmp18;
    return tmp6(ActionSheet.ActionSheet, obj4);
  }
  tmp6 = closure_6;
  let selected;
  if (otherOption != null) {
    selected = otherOption.selected;
  }
  if (true === selected) {
    selectedGuildId = other;
  }
  const obj10 = {
    hasIcons: true,
    value: selectedGuildId,
    onChange: function handlePick(arg0) {
      closure_0 = arg0;
      if (arg0 === other) {
        ActionSheetActionCreatorsDefault.hideActionSheet(require);
        if (otherOption != null) {
          otherOption.onPick();
        }
      } else {
        const found = guilds.find((id) => id.id === closure_0);
        if (null != found) {
          ActionSheetActionCreatorsDefault.hideActionSheet(require);
          dependencyMap(found);
        }
      }
    },
    accessibilityLabel: title,
    children: null,
  };
  if (null != tmp5) {
    const obj11 = { value: other, label: null, labelLineClamp: 1, icon: null };
    ({ label: obj5.label, icon: obj5.icon } = tmp5);
    const items2 = [tmp6(TableRadioRow.TableRadioRow, obj11, other)];
    let items3 = items2;
  } else {
    items3 = [];
  }
  const items4 = [
    ...items3,
    ...memo.map((guild) => {
      const obj = { value: guild.id, label: guild.name, labelLineClamp: 1, icon: null };
      const obj2 = { guild, size: GuildIcon.GuildIconSizes.SMALL_32 };
      obj.icon = closure_1_6(guilds(6874), obj2);
      return closure_1_6(TableRadioRow.TableRadioRow, obj, guild.id);
    }),
  ];
  obj10.children = items4;
  tmp6Result = tmp6(TableRadioGroup.TableRadioGroup, obj10);
  str = tmp4[0];
}
