// discord_app/modules/conjure/builder/native/ConjureEditorOpenChannelPill.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import ArrowAngleRightUpIcon from "../../../../design/components/Icon/native/redesign/generated/ArrowAngleRightUpIcon.tsx";
import AnimatedPressableOpacityDefault from "../../shared/native/AnimatedPressableOpacity.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  row: {
    alignItems: "center",
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingVertical: nativeDefault.space.PX_4,
  },
  pill: null,
  pillInline: null,
};
const obj3 = {
  alignItems: "center",
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingVertical: nativeDefault.space.PX_4,
};
obj2.pill = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_6,
  minHeight: nativeDefault.space.PX_32,
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
};
let obj4 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_6,
  minHeight: nativeDefault.space.PX_32,
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.pillInline = { flexShrink: 0, minHeight: nativeDefault.space.PX_40 };
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorOpenChannelPill.tsx");

export default function ConjureEditorOpenChannelPill(inline) {
  let flag = inline.inline;
  if (flag === undefined) {
    flag = false;
  }
  ({ label, IconComponent } = inline);
  if (IconComponent === undefined) {
    IconComponent = ArrowAngleRightUpIcon.ArrowAngleRightUpIcon;
  }
  const tmp3 = closure_6();
  if (label == null) {
    const intl = util.intl;
    label = intl.string(_modDef4499.BNaTA3);
  }
  items = [tmp3.pill];
  let pillInline = flag;
  if (flag) {
    pillInline = tmp3.pillInline;
  }
  const obj = {
    style: items,
    onPress: inline.onPress,
    accessibilityRole: "button",
    accessibilityLabel: label,
    children: null,
  };
  items[1] = pillInline;
  const obj2 = { importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, children: null };
  const tmp10 = AnimatedPressableOpacityDefault;
  obj2.children = React4(IconComponent, { size: "xs", color: nativeDefault.colors.INTERACTIVE_ICON_DEFAULT });
  const items1 = [
    React4(View, obj2),
    React4(Text_Text.Text, {
      variant: "body-sm/semibold",
      color: "text-default",
      lineClamp: 1,
      maxFontSizeMultiplier: 2,
      children: label,
    }),
  ];
  obj.children = items1;
  const tmp7Result = hasOwnProperty(tmp10, obj);
  let tmp11Result = tmp7Result;
  if (!flag) {
    const obj4 = { style: tmp3.row, children: tmp7Result };
    tmp11Result = React4(View, obj4);
  }
  return tmp11Result;
}
