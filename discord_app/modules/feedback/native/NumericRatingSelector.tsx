// discord_app/modules/feedback/native/NumericRatingSelector.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import useA11yRolesNative from "../../../../discord_common/js/packages/design/hooks/useA11yRolesNative.tsx";
import Stack_Stack from "../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function Score(score) {
  score = score.score;
  const onChange = score.onChange;
  score = undefined;
  ({ value, getScoreLabel } = score);
  score = closure_8();
  closure_3 = tmp;
  const obj2 = {};
  const merged = Object.assign(useA11yRolesNative.useRadioA11yNative({ selected: tmp }));
  obj2.accessibilityLabel = getScoreLabel(score);
  obj2.hitSlop = nativeDefault.space.PX_4;
  obj2.style = function style(arg0) {
    items = [score.score];
    if (closure_3) {
      let pressed = score.selected;
    } else if (tmp) {
      pressed = score.pressed;
    }
    items[1] = pressed;
    return items;
  };
  obj2.onPress = function onPress() {
    return onChange(score);
  };
  obj2.children = hasOwnProperty(Text_Text.Text, {
    variant: "body-md/semibold",
    color: "text-strong",
    lineClamp: 1,
    adjustsFontSizeToFit: true,
    children: score,
  });
  return hasOwnProperty(React3, obj2);
}
get_ActivityIndicator = fn(17);
({ Pressable: c3, View: closure_4 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const arr = Array.from({ length: 11 }, (arg0, arg1) => arg1);
let items = [arr.slice(0, 6), arr.slice(6)];
const createStyles = fn(5244);
let obj2 = {
  scale: { gap: nativeDefault.space.PX_8, direction: "ltr" },
  row: null,
  score: null,
  selected: null,
  pressed: null,
};
const obj3 = { gap: nativeDefault.space.PX_8, direction: "ltr" };
obj2.row = { flexDirection: "row", justifyContent: "center", gap: nativeDefault.space.PX_8 };
let size = {
  width: nativeDefault.space.PX_48,
  height: nativeDefault.space.PX_48,
  borderRadius: nativeDefault.radii.sm,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_STRONG,
  backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_DEFAULT,
  alignItems: "center",
  justifyContent: "center",
};
obj2.score = size;
const obj4 = { flexDirection: "row", justifyContent: "center", gap: nativeDefault.space.PX_8 };
obj2.selected = {
  backgroundColor: nativeDefault.colors.TOGGLEBUTTON_BACKGROUND_SELECTED,
  borderColor: nativeDefault.colors.TOGGLEBUTTON_BORDER_SELECTED,
};
const obj5 = {
  backgroundColor: nativeDefault.colors.TOGGLEBUTTON_BACKGROUND_SELECTED,
  borderColor: nativeDefault.colors.TOGGLEBUTTON_BORDER_SELECTED,
};
obj2.pressed = { backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_ACTIVE };
let closure_8 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/feedback/native/NumericRatingSelector.tsx");

export default function NumericRatingSelector(arg0) {
  ({ value: require, onChange: importDefault, label, scaleDescription, getScoreLabel: dependencyMap } = arg0);
  const tmp = closure_8();
  const row = tmp;
  const obj = { spacing: nativeDefault.space.PX_16, children: null };
  items = [closure_5(Text_Text.Text, { variant: "heading-lg/semibold", accessibilityRole: "header", children: label })];
  const obj2 = {
    style: tmp.scale,
    accessibilityRole: "radiogroup",
    accessibilityLabel: label,
    accessibilityHint: scaleDescription,
    children: null,
  };
  const items1 = [
    closure_5(Text_Text.Text, {
      variant: "body-xs/normal",
      color: "text-subtle",
      importantForAccessibility: "no",
      accessibilityElementsHidden: true,
      children: scaleDescription,
    }),
    items.map((arr, index) =>
      hasOwnProperty(
        React4,
        {
          style: row.row,
          children: arr.map((score) => closure_2_5(Score, { score, value, onChange, getScoreLabel }, score)),
        },
        index,
      ),
    ),
  ];
  obj2.children = items1;
  items[1] = closure_6(closure_4, obj2);
  obj.children = items;
  return closure_6(Stack_Stack.Stack, obj);
}
