// discord_app/modules/conjure/builder/native/ConjureEditorIconButton.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import BaseIconButton from "../../../../design/components/Button/native/BaseIconButton.native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
let obj = { lg: nativeDefault.space.PX_48 - nativeDefault.space.PX_4 };
const createStyles = fn(5398);
let obj3 = { pill: null };
let size = { borderRadius: nativeDefault.radii.round, width: obj.lg, height: obj.lg };
obj3.pill = size;
let closure_4 = createStyles.createStyles(obj3);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorIconButton.tsx");

export default function ConjureEditorIconButton(arg0) {
  ({ active, disabled } = arg0);
  ({ IconComponent, onPress, accessibilityLabel } = arg0);
  if (disabled === undefined) {
    disabled = false;
  }
  let str = "secondary";
  if (true === active) {
    str = "primary";
  }
  const obj = {
    variant: str,
    size: "sm",
    pillStyle: closure_4().pill,
    icon: null,
    onPress: null,
    disabled: null,
    accessibilityLabel: null,
    accessibilityState: null,
  };
  colors = nativeDefault.colors;
  obj.icon = (
    <IconComponent size="refresh_sm" color={true === active ? colors.ICON_OVERLAY_LIGHT : colors.ICON_STRONG} />
  );
  obj.onPress = onPress;
  obj.disabled = disabled;
  obj.accessibilityLabel = accessibilityLabel;
  let tmp5;
  if (null != active) {
    const obj3 = { selected: tmp2, disabled };
    tmp5 = obj3;
  }
  obj.accessibilityState = tmp5;
  return jsx(BaseIconButton.BaseIconButton, {
    variant: str,
    size: "sm",
    pillStyle: closure_4().pill,
    icon: null,
    onPress: null,
    disabled: null,
    accessibilityLabel: null,
    accessibilityState: null,
  });
}
export const CONJURE_EDITOR_BUTTON_SIZES = obj;
