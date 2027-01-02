// === Module 19708: ConjureEditorIconButton ===

// Module 19708 (ConjureEditorIconButton)
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import ButtonHooks from "ButtonHooks" /* 5946 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import noop from "module_19" /* 19 */;

const module_1662 = _mod1662;

require = fn;
let closure_3 = ["style"];
const jsx = fn(21).jsx;
let obj = { lg: nativeDefault.space.PX_48 - nativeDefault.space.PX_4 };
let closure_6 = module_1662.createAnimatedComponent(fn(17).Pressable);
const createStyles = fn(5398);
let obj2 = { button: null };
let size = { width: obj.lg, height: obj.lg, borderRadius: nativeDefault.radii.lg, borderWidth: fn(5945).BUTTON_BORDER_WIDTH, borderColor: nativeDefault.colors.BORDER_MUTED, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, alignItems: "center", justifyContent: "center" };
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
};
export const CONJURE_EDITOR_BUTTON_SIZES = obj;