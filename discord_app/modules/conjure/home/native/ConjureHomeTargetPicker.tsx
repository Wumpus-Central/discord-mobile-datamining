// discord_app/modules/conjure/home/native/ConjureHomeTargetPicker.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import TableRowIcon from "../../../../design/components/TableRow/native/TableRowIcon.native.tsx";
import UserIcon from "../../../../design/components/Icon/native/redesign/generated/UserIcon.tsx";
import ConjureServerPickerSheetDefault from "../../shared/native/ConjureServerPickerSheet.tsx";
import conjureTarget from "../../create/conjureTarget.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const CONJURE_HOME_TARGET_SHEET = "CONJURE_HOME_TARGET_SHEET";
const createStyles = fn(5398);
let obj2 = {
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: nativeDefault.space.PX_6,
    maxWidth: nativeDefault.space.PX_192,
    minHeight: nativeDefault.space.PX_32,
    paddingHorizontal: nativeDefault.space.PX_10,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
    borderRadius: nativeDefault.radii.round,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  },
  guildIcon: null,
  label: null,
};
let obj3 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_6,
  maxWidth: nativeDefault.space.PX_192,
  minHeight: nativeDefault.space.PX_32,
  paddingHorizontal: nativeDefault.space.PX_10,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.guildIcon = { borderRadius: nativeDefault.radii.xs };
obj2.label = { flexShrink: 1 };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/home/native/ConjureHomeTargetPicker.tsx");

export default function ConjureHomeTargetPicker(target) {
  target = target.target;
  const onChange = target.onChange;
  let guilds;
  let found;
  const tmp = closure_8();
  guilds = onChange(guilds[5])(target.guilds);
  let intl = target(guilds[6]).intl;
  const stringResult = intl.string(onChange(guilds[7]).UPLaGM);
  noop = stringResult;
  let tmp6 = null;
  if (target !== target(guilds[8]).CONJURE_TARGET_USER) {
    found = guilds.find((id) => id.id === target);
    if (found == null) {
      found = null;
    }
    tmp6 = found;
  }
  found = tmp6;
  let name;
  if (tmp6 != null) {
    name = tmp6.name;
  }
  if (name == null) {
    name = stringResult;
  }
  const intl2 = tmp4(tmp3[6]).intl;
  const formatToPlainStringResult = intl2.formatToPlainString(onChange(guilds[7]).Lyx6pW, { name });
  let tmp10 = null != onChange;
  if (tmp10) {
    tmp10 = guilds.length > 0;
  }
  let id;
  if (tmp6 != null) {
    id = tmp6.id;
  }
  items = [id, onChange, guilds, target, stringResult];
  const callback = noop.useCallback(() => {
    if (null != onChange) {
      const obj2 = { key: CONJURE_HOME_TARGET_SHEET, stackingBehavior: "stack", content: null };
      const obj4 = {
        sheetKey: CONJURE_HOME_TARGET_SHEET,
        title: null,
        guilds: null,
        selectedGuildId: null,
        onPick: null,
        otherOption: null,
      };
      const obj3 = ActionSheetActionCreators;
      const intl = util.intl;
      obj4.title = intl.string(_modDef4499.NyVn6T);
      obj4.guilds = guilds;
      let id;
      if (found != null) {
        id = found.id;
      }
      if (id == null) {
        id = null;
      }
      obj4.selectedGuildId = id;
      obj4.onPick = function onPick(id) {
        return onChange(id.id);
      };
      const obj = { label, icon: null, selected: null, onPick: null };
      const obj5 = { IconComponent: UserIcon.UserIcon };
      obj.icon = hasOwnProperty(TableRowIcon.TableRowIcon, obj5);
      obj.selected = target === conjureTarget.CONJURE_TARGET_USER;
      obj.onPick = function onPick() {
        return onChange(target(arr[8]).CONJURE_TARGET_USER);
      };
      obj4.otherOption = obj;
      obj2.content = hasOwnProperty(ConjureServerPickerSheetDefault, obj4);
      obj3.showActionSheet(obj2);
    }
  }, items);
  if (null != tmp6) {
    let obj2 = { guild: tmp6, size: tmp4(tmp3[13]).GuildIconSizes.XXSMALL, selected: false, style: tmp.guildIcon };
    let tmp15 = closure_5(tmp2(tmp3[13]), obj2);
    let tmp16 = closure_5;
    const tmp2Result = tmp2(tmp3[13]);
  } else {
    let obj = { size: "xxs", color: tmp2(tmp3[4]).colors.ICON_SUBTLE, accessible: false };
    tmp15 = closure_5(tmp4(tmp3[12]).UserIcon, obj);
    tmp16 = closure_5;
  }
  if (tmp10) {
    let obj3 = {
      scaleAmountInPx: 4,
      style: tmp.pill,
      onPress: callback,
      accessibilityRole: "button",
      accessibilityLabel: formatToPlainStringResult,
      children: null,
    };
    const items1 = [tmp15, ,];
    let obj4 = { variant: "body-xs/medium", color: "text-default", lineClamp: 1, style: tmp.label, children: name };
    items1[1] = tmp16(tmp4(tmp3[14]).Text, obj4);
    let obj5 = { size: "xxs", color: tmp2(tmp3[4]).colors.ICON_SUBTLE, accessible: false };
    items1[2] = tmp16(tmp4(tmp3[16]).ChevronSmallDownIcon, obj5);
    obj3.children = items1;
    let tmp19Result = closure_6(tmp4(tmp3[15]).PressableScale, obj3);
  } else {
    const obj6 = { style: tmp.pill, accessible: true, accessibilityLabel: formatToPlainStringResult, children: null };
    const items2 = [tmp15];
    const obj7 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, style: tmp.label, children: name };
    items2[1] = tmp16(tmp4(tmp3[14]).Text, obj7);
    obj6.children = items2;
    tmp19Result = closure_6(found, obj6);
  }
  return tmp19Result;
}
