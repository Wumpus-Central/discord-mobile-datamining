// discord_app/modules/conjure/builder/native/ConjureChatHeader.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import ArrowLargeLeftIcon from "../../../../design/components/Icon/native/redesign/generated/ArrowLargeLeftIcon.tsx";
import ClientThemesOverrides from "../../../client_themes/native/ClientThemesOverrides.tsx";
import AnimatedPressableOpacityDefault from "../../shared/native/AnimatedPressableOpacity.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const PX_48 = nativeDefault.space.PX_48;
const createStyles = fn(5398);
let closure_7 = createStyles.createStyles((paddingTop) => {
  const obj = {
    header: {
      flexDirection: "row",
      alignItems: "center",
      flexShrink: 0,
      minHeight: paddingTop + PX_48,
      paddingTop,
      paddingStart: nativeDefault.space.PX_8,
      paddingEnd: nativeDefault.space.PX_16,
    },
    back: null,
  };
  const obj2 = {
    flexDirection: "row",
    alignItems: "center",
    flexShrink: 0,
    minHeight: paddingTop + PX_48,
    paddingTop,
    paddingStart: nativeDefault.space.PX_8,
    paddingEnd: nativeDefault.space.PX_16,
  };
  obj.back = { padding: nativeDefault.space.PX_8 };
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureChatHeader.tsx");

export default function ConjureChatHeader(arg0) {
  ({ title, actions, onBack } = arg0);
  const tmp = closure_7(useSafeAreaInsetsDefault().top);
  const obj2 = { style: null, children: null };
  items = [tmp.header, ClientThemesOverrides.useGradientTop()];
  obj2.style = items;
  const obj3 = {
    style: tmp.back,
    onPress: onBack,
    accessibilityRole: "button",
    accessibilityLabel: null,
    children: null,
  };
  const intl = util.intl;
  obj3.accessibilityLabel = intl.string(util.t["13/7kX"]);
  const tmp2 = AnimatedPressableOpacityDefault;
  obj3.children = React4(ArrowLargeLeftIcon.ArrowLargeLeftIcon, {
    size: "md",
    color: nativeDefault.colors.INTERACTIVE_ICON_DEFAULT,
  });
  const items1 = [React4(tmp2, obj3), title, actions];
  obj2.children = items1;
  return hasOwnProperty(View, obj2);
}
export const CONJURE_EDITOR_HEADER_HEIGHT = PX_48;
