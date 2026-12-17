// discord_app/modules/conjure/projects/native/ConjureProjectHeaderTitle.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import ConjureProjectIconDefault from "ConjureProjectIcon.tsx";
import AnimatedPressableOpacityDefault from "../../shared/native/AnimatedPressableOpacity.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const createStyles = fn(5315);
let obj2 = {
  row: {
    flex: 1,
    marginEnd: nativeDefault.space.PX_8,
    flexDirection: "row",
    alignItems: "center",
    gap: nativeDefault.space.PX_8,
    padding: nativeDefault.space.PX_8,
  },
  titleText: { flexShrink: 1 },
};
let closure_5 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectHeaderTitle.tsx");

export default function ConjureProjectHeaderTitle(onPress) {
  ({ project, title } = onPress);
  const tmp = closure_5();
  let str;
  if (null == project) {
    str = "header";
  }
  const tmp2Result = React3(Text_Text.Text, {
    accessibilityRole: str,
    lineClamp: 1,
    maxFontSizeMultiplier: 2,
    variant: "body-md/medium",
    color: "text-default",
    style: tmp.titleText,
    children: title,
  });
  let tmp6 = tmp2Result;
  if (null != project) {
    const obj2 = {
      style: tmp.row,
      onPress: onPress.onPress,
      accessibilityRole: "button",
      accessibilityLabel: title,
      accessibilityHint: null,
      children: null,
    };
    const intl = util.intl;
    obj2.accessibilityHint = intl.string(util.t.hd0b7t);
    const obj3 = { project, size: "title" };
    items = [React3(ConjureProjectIconDefault, obj3), tmp2Result];
    obj2.children = items;
    tmp6 = React4(AnimatedPressableOpacityDefault, obj2);
  }
  return tmp6;
}
