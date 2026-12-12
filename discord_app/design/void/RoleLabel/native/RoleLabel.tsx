// discord_app/design/void/RoleLabel/native/RoleLabel.tsx
import initialize from "../../../../../discord_common/js/packages/flux/index.tsx";
import native from "../../native.tsx";
import Text_Text from "../../../components/Text/native/Text.tsx";
import enhanced_role_colors_EnhancedRoleColorUtils from "../../../../modules/premium/enhanced_role_colors/native/EnhancedRoleColorUtils.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../../modules/a11y/AccessibilityStore.tsx";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5244);
let closure_6 = createStyles.createStyles({
  container: { display: "flex", flexDirection: "row" },
  roleDot: { marginRight: 4 },
});
const size = fn(2);
const result = size.fileFinishedImporting("design/void/RoleLabel/native/RoleLabel.tsx");

export function RoleLabel(name) {
  ({ color, colors, guildId } = name);
  const tmp = closure_6();
  items = [AccessibilityStore];
  const stateFromStores = initialize.useStateFromStores(items, () => roleStyle.roleStyle);
  const processColorStringsArray = enhanced_role_colors_EnhancedRoleColorUtils.useProcessColorStringsArray(colors);
  const isRoleStyleAndRoleColorsEligibleForERC =
    enhanced_role_colors_EnhancedRoleColorUtils.useIsRoleStyleAndRoleColorsEligibleForERC(
      guildId,
      undefined,
      stateFromStores,
      processColorStringsArray,
    );
  let tmp7 = "username" !== stateFromStores;
  if (!tmp7) {
    tmp7 = null == color;
  }
  if (!tmp7) {
    tmp7 = isRoleStyleAndRoleColorsEligibleForERC;
  }
  if (!tmp7) {
    const obj4 = { color };
  }
  const obj5 = { style: tmp.container, children: null };
  let tmp12 = "dot" === stateFromStores;
  if (tmp12) {
    tmp12 = null != color;
  }
  if (tmp12) {
    const obj6 = { guildId, color, colors, containerStyles: tmp.roleDot };
    tmp12 = React4(native.RoleDot, obj6);
  }
  const items1 = [tmp12];
  const obj7 = {
    variant: "heading-sm/semibold",
    color: "mobile-text-heading-primary",
    style: {},
    maxFontSizeMultiplier: 2,
    gradientColors: null,
    children: null,
  };
  let tmp16;
  if (isRoleStyleAndRoleColorsEligibleForERC) {
    tmp16 = processColorStringsArray;
  }
  obj7.gradientColors = tmp16;
  obj7.children = name.name;
  items1[1] = React4(Text_Text.Text, obj7);
  obj5.children = items1;
  return hasOwnProperty(View, obj5);
}
