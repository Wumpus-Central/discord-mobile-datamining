// discord_app/modules/user_settings/profiles/native/FloatingNavBar.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import native from "../../../../../discord_common/js/packages/design/native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import LinearGradientDefault from "../../../../../_runtime/05699_LinearGradient.js";
import native2 from "../../../../design/components/experimental/native.tsx";
import useUserProfileFloatingNavBarColorsDefault from "../../../user_profile/hooks/native/useUserProfileFloatingNavBarColors.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function BaseButton(arg0) {
  ({ label, selected } = arg0);
  ({ IconComponent, accessibilityRole, onPress } = arg0);
  const tmp = closure_11(true === selected);
  const obj = {
    style: tmp.button,
    accessibilityRole,
    accessibilityLabel: label,
    accessibilityState: null,
    onPress: null,
    hitSlop: null,
    children: null,
  };
  let tmp5;
  if (null != selected) {
    const obj2 = { selected };
    tmp5 = obj2;
  }
  obj.accessibilityState = tmp5;
  obj.onPress = onPress;
  obj.hitSlop = rect;
  items = [
    timestampProducer(IconComponent, { size: "md", color: nativeDefault.colors.TEXT_DEFAULT }),
    timestampProducer(Text_Text.Text, {
      style: tmp.label,
      variant: "body-xs/semibold",
      color: "text-default",
      maxFontSizeMultiplier: 2,
      lineClamp: 1,
      children: label,
    }),
  ];
  obj.children = items;
  return metroImportDefault(native2.PressableScale, obj);
}
get_ActivityIndicator = fn(17);
({ StyleSheet: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const rect = { top: nativeDefault.space.PX_4, bottom: nativeDefault.space.PX_4 };
let createStyles = fn(5154);
let closure_9 = createStyles.createStyles((arg0, backgroundColor, borderColor) => {
  const obj = { wrap: null, scrim: null, bar: null };
  const obj2 = {};
  const merged = Object.assign(React4.absoluteFillObject);
  obj2.top = undefined;
  obj2.alignItems = "center";
  obj2.paddingHorizontal = nativeDefault.space.PX_16;
  obj.wrap = obj2;
  const merged1 = Object.assign(React4.absoluteFillObject);
  obj.scrim = {};
  const merged2 = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
  obj.bar = {
    marginBottom: nativeDefault.space.PX_4 + arg0,
    maxWidth: "100%",
    padding: nativeDefault.space.PX_4,
    borderRadius: nativeDefault.radii.lg,
    backgroundColor,
    borderColor,
    borderWidth: 1,
    flexDirection: "row",
  };
  return obj;
});
createStyles = fn(5154);
let closure_10 = createStyles.createStyles({ tabList: { flexDirection: "row", flexShrink: 1 } });
createStyles = fn(5154);
let closure_11 = createStyles.createStyles((arg0) => {
  const obj = {
    width: 72,
    flexShrink: 1,
    minHeight: 48,
    borderRadius: nativeDefault.modules.button.BORDER_RADIUS,
    backgroundColor: null,
    alignItems: "center",
    justifyContent: "center",
  };
  let prop;
  if (arg0) {
    prop = nativeDefault.colors.BACKGROUND_MOD_STRONG;
  }
  const obj2 = { button: obj, label: { marginTop: nativeDefault.space.PX_4, textAlign: "center" } };
  obj.backgroundColor = prop;
  return obj2;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/FloatingNavBar.tsx");

export default function FloatingNavBar(children) {
  const onHeightChange = children.onHeightChange;
  const themeContext = native.useThemeContext();
  const tmp2 = useUserProfileFloatingNavBarColorsDefault(themeContext);
  const tmp3 = closure_9(useSafeAreaInsetsDefault().bottom, tmp2.baseColor, tmp2.borderColor);
  items = [onHeightChange];
  const obj2 = {
    style: tmp3.wrap,
    pointerEvents: "box-none",
    onLayout: noop.useCallback((nativeEvent) => {
      if (onHeightChange != null) {
        tmp(nativeEvent.nativeEvent.layout.height);
      }
    }, items),
    children: null,
  };
  const obj3 = { style: tmp3.scrim };
  const merged = Object.assign(tmp2.gradientProps);
  obj3.pointerEvents = "none";
  const items1 = [
    timestampProducer(LinearGradientDefault, obj3),
    timestampProducer(hasOwnProperty, { style: tmp3.bar, children: children.children }),
  ];
  obj2.children = items1;
  return metroImportDefault(hasOwnProperty, obj2);
}
export function FloatingNavBarButton(arg0) {
  const obj = {};
  const merged = Object.assign(arg0);
  obj.accessibilityRole = "button";
  return timestampProducer(BaseButton, obj);
}
export function FloatingNavBarTabButton(arg0) {
  const obj = {};
  const merged = Object.assign(arg0);
  obj.accessibilityRole = "tab";
  return timestampProducer(BaseButton, obj);
}
export function FloatingNavBarTabList(children) {
  return timestampProducer(hasOwnProperty, {
    style: closure_10().tabList,
    accessibilityRole: "tablist",
    children: children.children,
  });
}
