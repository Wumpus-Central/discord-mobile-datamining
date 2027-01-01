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
const rect = { top: nativeDefault.space.PX_6, bottom: nativeDefault.space.PX_6, left: 0, right: 0 };
const createStyles = fn(5398);
let obj = {
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: nativeDefault.space.PX_8,
    maxWidth: nativeDefault.space.PX_192,
    minHeight: nativeDefault.space.PX_32,
    padding: nativeDefault.space.PX_6,
    borderRadius: nativeDefault.radii.sm,
  },
  personalIcon: null,
  unselectedPill: null,
  guildIcon: null,
  label: null,
  chevron: null,
};
let size = {
  width: nativeDefault.space.PX_20,
  height: nativeDefault.space.PX_20,
  borderRadius: nativeDefault.radii.xs,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  alignItems: "center",
  justifyContent: "center",
};
obj.personalIcon = size;
let obj3 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  maxWidth: nativeDefault.space.PX_192,
  minHeight: nativeDefault.space.PX_32,
  padding: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.sm,
};
obj.unselectedPill = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL };
let obj4 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL };
obj.guildIcon = { borderRadius: nativeDefault.radii.xs };
obj.label = { flexShrink: 1 };
let obj5 = { borderRadius: nativeDefault.radii.xs };
obj.chevron = { marginStart: -nativeDefault.space.PX_4 };
let closure_9 = createStyles.createStyles(obj);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/home/native/ConjureHomeTargetPicker.tsx");

export default function ConjureHomeTargetPicker(target) {
  target = target.target;
  const onChange = target.onChange;
  let placeholder = target.placeholder;
  let guilds;
  let guildIcon;
  const tmp = closure_9();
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
      const items1 = [tmp.pill];
      let unselectedPill;
      if (null == target) {
        unselectedPill = tmp.unselectedPill;
      }
      let obj2 = {
        scaleAmountInPx: 4,
        style: null,
        hitSlop: null,
        onPress: null,
        accessibilityRole: "button",
        accessibilityLabel: null,
        children: null,
      };
      items1[1] = unselectedPill;
      obj2.style = items1;
      obj2.hitSlop = rect;
      obj2.onPress = tmp12;
      obj2.accessibilityLabel = formatToPlainStringResult;
      const items2 = [null, ,];
      let str = "text-subtle";
      if (null == target) {
        str = "text-strong";
      }
      let obj3 = { variant: "body-sm/medium", color: str, lineClamp: 1, style: tmp.label, children: placeholder };
      items2[1] = closure_5(tmp4(tmp3[14]).Text, obj3);
      let obj4 = {
        style: tmp.chevron,
        importantForAccessibility: "no-hide-descendants",
        accessibilityElementsHidden: true,
        children: null,
      };
      colors = tmp2(tmp3[3]).colors;
      let obj5 = { size: "xxs", color: null == target ? colors.ICON_DEFAULT : colors.ICON_SUBTLE, accessible: false };
      obj4.children = closure_5(tmp4(tmp3[16]).ChevronSmallDownIcon, obj5);
      items2[2] = closure_5(guildIcon, obj4);
      obj2.children = items2;
      return closure_6(tmp4(tmp3[15]).PressableScale, obj2);
    } else {
      const obj6 = { style: tmp.pill, accessible: true, accessibilityLabel: formatToPlainStringResult, children: null };
      const items3 = [null];
      const obj7 = {
        variant: "body-sm/medium",
        color: "text-subtle",
        lineClamp: 1,
        style: tmp.label,
        children: placeholder,
      };
      items3[1] = closure_5(tmp4(tmp3[14]).Text, obj7);
      obj6.children = items3;
      return closure_6(guildIcon, obj6);
    }
  } else if (null != guildIcon) {
    const obj8 = { guild: guildIcon, size: tmp4(tmp3[13]).GuildIconSizes.XSMALL_20, selected: false, style: null };
    guildIcon = tmp.guildIcon;
    obj8.style = guildIcon;
    let tmp15 = closure_5(tmp2(tmp3[13]), obj8);
    const tmp2Result = tmp2(tmp3[13]);
  } else {
    let obj = {
      style: tmp.personalIcon,
      importantForAccessibility: "no-hide-descendants",
      accessibilityElementsHidden: true,
      children: null,
    };
    const obj9 = { size: "xxs", color: tmp2(tmp3[3]).colors.ICON_SUBTLE, accessible: false };
    obj.children = closure_5(tmp4(tmp3[12]).UserIcon, obj9);
    tmp15 = closure_5(guildIcon, obj);
  }
}
