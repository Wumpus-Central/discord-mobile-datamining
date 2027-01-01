// discord_app/modules/conjure/builder/native/ConjureEditorIconButton.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import ButtonHooks from "../../../../design/components/Button/native/ButtonHooks.native.tsx";
import _objectWithoutProperties from "../../../../../_runtime/metro/00109__objectWithoutProperties.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const module_1662 = _mod1662;

require = fn;
let closure_3 = ["style"];
const jsx = fn(21).jsx;
let obj = { lg: nativeDefault.space.PX_48 - nativeDefault.space.PX_4 };
let closure_6 = module_1662.createAnimatedComponent(fn(17).Pressable);
const createStyles = fn(5398);
let obj2 = { button: null };
let size = {
  width: obj.lg,
  height: obj.lg,
  borderRadius: nativeDefault.radii.lg,
  borderWidth: fn(5945).BUTTON_BORDER_WIDTH,
  borderColor: nativeDefault.colors.BORDER_MUTED,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  alignItems: "center",
  justifyContent: "center",
};
let merged = Object.assign(nativeDefault.shadows.SHADOW_LEDGE);
obj2.button = size;
let closure_7 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorIconButton.tsx");

export default function ConjureEditorIconButton(arg0) {
  ({ IconComponent, onPress, accessibilityLabel } = arg0);
  const tmp = closure_7();
  const sharedValue = _mod1662.useSharedValue(0);
  const buttonPressAnimationProps = ButtonHooks.useButtonPressAnimationProps(sharedValue);
  const obj3 = {};
  const merged = Object.assign(_objectWithoutProperties(buttonPressAnimationProps, closure_3));
  items = [tmp.button, buttonPressAnimationProps.style];
  obj3.style = items;
  obj3.onPress = onPress;
  obj3.accessibilityRole = "button";
  obj3.accessibilityLabel = accessibilityLabel;
  obj3.children = <IconComponent size="refresh_sm" color={nativeDefault.colors.ICON_STRONG} />;
  return <closure_6 />;
}
export const CONJURE_EDITOR_BUTTON_SIZES = obj;
