// discord_app/modules/conjure/builder/native/ConjureEditorIconButton.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import BaseIconButton from "../../../../design/components/Button/native/BaseIconButton.native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
const CONJURE_EDITOR_BUTTON_SIZES = {
  sm: { size: nativeDefault.space.PX_32, radius: nativeDefault.radii.sm },
  md: null,
  lg: null,
};
const obj2 = { size: nativeDefault.space.PX_32, radius: nativeDefault.radii.sm };
CONJURE_EDITOR_BUTTON_SIZES.md = {
  size: nativeDefault.space.PX_40 - nativeDefault.space.PX_4,
  radius: nativeDefault.radii.md,
};
const obj3 = { size: nativeDefault.space.PX_40 - nativeDefault.space.PX_4, radius: nativeDefault.radii.md };
CONJURE_EDITOR_BUTTON_SIZES.lg = {
  size: nativeDefault.space.PX_48 - nativeDefault.space.PX_4,
  radius: nativeDefault.radii.lg,
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorIconButton.tsx");

export default function ConjureEditorIconButton(size) {
  let str = size.size;
  ({ IconComponent, onPress, accessibilityLabel, accessibilityHint } = size);
  if (str === undefined) {
    str = "md";
  }
  let flag = size.primary;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = size.loading;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let flag3 = size.disabled;
  if (flag3 === undefined) {
    flag3 = false;
  }
  let flag4 = size.muted;
  if (flag4 === undefined) {
    flag4 = false;
  }
  let str2 = "secondary";
  if (flag) {
    str2 = "primary";
  }
  obj = {
    variant: str2,
    size: "sm",
    pillStyle: { width: obj[str].size, height: obj[str].size, borderRadius: obj[str].radius },
    icon: null,
    onPress: null,
    loading: null,
    disabled: null,
    accessibilityLabel: null,
    accessibilityHint: null,
  };
  colors = nativeDefault.colors;
  if (flag) {
    let CONTROL_PRIMARY_TEXT_DEFAULT = colors.CONTROL_PRIMARY_TEXT_DEFAULT;
  } else {
    CONTROL_PRIMARY_TEXT_DEFAULT = flag4 ? colors.ICON_MUTED : colors.CONTROL_SECONDARY_TEXT_DEFAULT;
  }
  obj.icon = <IconComponent size="refresh_sm" color={CONTROL_PRIMARY_TEXT_DEFAULT} />;
  obj.onPress = onPress;
  obj.loading = flag2;
  if (!flag2) {
    flag2 = flag3;
  }
  obj.disabled = flag2;
  obj.accessibilityLabel = accessibilityLabel;
  obj.accessibilityHint = accessibilityHint;
  return jsx(BaseIconButton.BaseIconButton, {
    variant: str2,
    size: "sm",
    pillStyle: { width: obj[str].size, height: obj[str].size, borderRadius: obj[str].radius },
    icon: null,
    onPress: null,
    loading: null,
    disabled: null,
    accessibilityLabel: null,
    accessibilityHint: null,
  });
}
export { CONJURE_EDITOR_BUTTON_SIZES };
