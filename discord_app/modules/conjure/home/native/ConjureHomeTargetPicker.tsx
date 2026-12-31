// discord_app/modules/conjure/home/native/ConjureHomeTargetPicker.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import TableRowIcon from "../../../../design/components/TableRow/native/TableRowIcon.native.tsx";
import UserIcon from "../../../../design/components/Icon/native/redesign/generated/UserIcon.tsx";
import conjureTarget from "../../create/conjureTarget.tsx";
import ConjureServerPickerSheetDefault from "../../shared/native/ConjureServerPickerSheet.tsx";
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
  let placeholder = target.placeholder;
  let guilds;
  let guildIcon;
  const tmp = closure_8();
  guilds = onChange(guilds[5])(target.guilds);
  let intl = target(guilds[6]).intl;
  const stringResult = intl.string(onChange(guilds[7]).UPLaGM);
  c3 = stringResult;
  if (placeholder == null) {
    const intl2 = tmp4(tmp3[6]).intl;
    placeholder = intl2.string(tmp2(tmp3[7]).AP5DwF);
  }
  guildIcon = null;
  if (null != target) {
    guildIcon = null;
    if (target !== tmp4(tmp3[8]).CONJURE_TARGET_USER) {
      let found = guilds.find((id) => id.id === target);
      if (found == null) {
        found = null;
      }
      guildIcon = found;
    }
  }
  if (null != target) {
    let name;
    if (guildIcon != null) {
      name = guildIcon.name;
    }
    if (name == null) {
      name = stringResult;
    }
    placeholder = name;
  }
  const intl3 = tmp4(tmp3[6]).intl;
  const formatToPlainStringResult = intl3.formatToPlainString(onChange(guilds[7]).Lyx6pW, { name: placeholder });
  let tmp10 = null != onChange;
  if (tmp10) {
    tmp10 = guilds.length > 0;
  }
  let id;
  if (guildIcon != null) {
    id = guildIcon.id;
  }
  items = [id, onChange, guilds, target, stringResult];
  if (null == target) {
    if (tmp10) {
      let obj2 = {
        scaleAmountInPx: 4,
        style: tmp.pill,
        onPress: tmp12,
        accessibilityRole: "button",
        accessibilityLabel: formatToPlainStringResult,
        children: null,
      };
      const items1 = [null, ,];
      let str = "text-default";
      if (null == target) {
        str = "text-subtle";
      }
      let obj3 = { variant: "body-xs/medium", color: str, lineClamp: 1, style: tmp.label, children: placeholder };
      items1[1] = closure_5(tmp4(tmp3[14]).Text, obj3);
      let obj4 = { size: "xxs", color: tmp2(tmp3[4]).colors.ICON_SUBTLE, accessible: false };
      items1[2] = closure_5(tmp4(tmp3[16]).ChevronSmallDownIcon, obj4);
      obj2.children = items1;
      let tmp18Result = closure_6(tmp4(tmp3[15]).PressableScale, obj2);
    } else {
      let obj5 = { style: tmp.pill, accessible: true, accessibilityLabel: formatToPlainStringResult, children: null };
      const items2 = [null];
      const obj6 = {
        variant: "body-xs/medium",
        color: "text-subtle",
        lineClamp: 1,
        style: tmp.label,
        children: placeholder,
      };
      items2[1] = closure_5(tmp4(tmp3[14]).Text, obj6);
      obj5.children = items2;
      tmp18Result = closure_6(guildIcon, obj5);
    }
    return tmp18Result;
  } else if (null != guildIcon) {
    const obj7 = { guild: guildIcon, size: tmp4(tmp3[13]).GuildIconSizes.XXSMALL, selected: false, style: null };
    guildIcon = tmp.guildIcon;
    obj7.style = guildIcon;
    let tmp14 = closure_5(tmp2(tmp3[13]), obj7);
    const tmp2Result = tmp2(tmp3[13]);
  } else {
    let obj = { size: "xxs", color: tmp2(tmp3[4]).colors.ICON_SUBTLE, accessible: false };
    tmp14 = closure_5(tmp4(tmp3[12]).UserIcon, obj);
  }
}
