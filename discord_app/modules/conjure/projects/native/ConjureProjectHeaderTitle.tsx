// discord_app/modules/conjure/projects/native/ConjureProjectHeaderTitle.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import GuildIconDefault from "../../../guild/native/GuildIcon.tsx";
import ConjureProjectIconDefault from "ConjureProjectIcon.tsx";
import AnimatedPressableOpacityDefault from "../../shared/native/AnimatedPressableOpacity.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../../stores/GuildStore.tsx";

const require = globalThis.__r;

const require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  row: {
    flex: 1,
    marginEnd: nativeDefault.space.PX_8,
    flexDirection: "row",
    alignItems: "center",
    gap: nativeDefault.space.PX_8,
    padding: nativeDefault.space.PX_8,
  },
  titles: { flex: 1, minWidth: 0, justifyContent: "center" },
  titleText: { flexShrink: 1 },
  subtitleRow: null,
  guildIcon: null,
  subtitleText: null,
};
let obj3 = {
  flex: 1,
  marginEnd: nativeDefault.space.PX_8,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  padding: nativeDefault.space.PX_8,
};
obj2.subtitleRow = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, minWidth: 0 };
let obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, minWidth: 0 };
obj2.guildIcon = { borderRadius: nativeDefault.radii.xs };
obj2.subtitleText = { flexShrink: 1 };
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectHeaderTitle.tsx");

export default function ConjureProjectHeaderTitle(onPress) {
  ({ project, title } = onPress);
  _require = undefined;
  const tmp = closure_7();
  let result = null;
  if (null != project) {
    result = require("conjureServerProject").conjureServerProjectGuildId(project);
    const obj = require("conjureServerProject");
  }
  _require = result;
  items = [GuildStore];
  const items1 = [result];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      let guild;
      if (null != c0) {
        guild = GuildStore.getGuild(tmp);
      }
      return guild;
    },
    items1,
  );
  if (null == project) {
    const obj3 = {
      accessibilityRole: "header",
      lineClamp: 1,
      maxFontSizeMultiplier: 2,
      variant: "body-md/medium",
      color: "text-default",
      style: tmp.titleText,
      children: title,
    };
    return closure_5(tmp5(5926).Text, obj3);
  } else {
    if (null != result) {
      let name;
      if (stateFromStores != null) {
        name = stateFromStores.name;
      }
      if (name == null) {
        const intl2 = tmp5(1114).intl;
        name = intl2.string(_modDef4499["6bhivN"]);
      }
      let stringResult = name;
    } else {
      const intl = tmp5(1114).intl;
      stringResult = intl.string(_modDef4499.KxFFKT);
    }
    const intl3 = tmp5(1114).intl;
    const stringResult1 = intl3.string(_modDef4499.wU9cFe);
    const items2 = [title, stringResult, stringResult1];
    const _Boolean = Boolean;
    const found = items2.filter(Boolean);
    const joined = found.join(", ");
    const obj4 = {
      style: tmp.row,
      onPress: onPress.onPress,
      accessibilityRole: "button",
      accessibilityLabel: joined,
      accessibilityHint: null,
      children: null,
    };
    const intl4 = tmp5(1114).intl;
    obj4.accessibilityHint = intl4.string(tmp5(1114).t.hd0b7t);
    const obj5 = { project, size: "list" };
    const items3 = [closure_5(ConjureProjectIconDefault, obj5)];
    const obj6 = { style: tmp.titles, children: null };
    const obj7 = {
      lineClamp: 1,
      maxFontSizeMultiplier: 2,
      variant: "body-sm/semibold",
      color: "text-default",
      children: title,
    };
    const items4 = [closure_5(tmp5(5926).Text, obj7)];
    const obj8 = { style: tmp.subtitleRow, children: null };
    if (null == result) {
      const obj9 = { size: "xxs", color: nativeDefault.colors.ICON_MUTED, accessible: false };
      let tmp18Result = closure_5(tmp5(11280).UserIcon, obj9);
    } else {
      tmp18Result = null;
      if (null != stateFromStores) {
        const obj10 = {
          guild: stateFromStores,
          size: tmp5(6874).GuildIconSizes.XXSMALL,
          selected: false,
          style: tmp.guildIcon,
        };
        tmp18Result = closure_5(GuildIconDefault, obj10);
        const tmp12Result = GuildIconDefault;
      }
    }
    const items5 = [tmp18Result];
    const obj11 = {
      lineClamp: 1,
      maxFontSizeMultiplier: 2,
      variant: "body-xs/medium",
      color: "text-muted",
      style: tmp.subtitleText,
      children: null,
    };
    const _HermesInternal = HermesInternal;
    obj11.children = "" + stringResult + " \u00B7 " + stringResult1;
    items5[1] = closure_5(tmp5(5926).Text, obj11);
    obj8.children = items5;
    items4[1] = closure_6(View, obj8);
    obj6.children = items4;
    items3[1] = closure_6(View, obj6);
    obj4.children = items3;
    return closure_6(AnimatedPressableOpacityDefault, obj4);
  }
  const obj2 = require("initialize");
}
