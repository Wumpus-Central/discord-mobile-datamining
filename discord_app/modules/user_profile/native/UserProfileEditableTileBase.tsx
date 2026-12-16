// discord_app/modules/user_profile/native/UserProfileEditableTileBase.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import Pressables from "../../../design/void/Pressables/native/Pressables.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const createStyles = fn(5310);
const obj2 = {
  default: { height: 100 },
  bar: { height: 48 },
  growingBar: { minHeight: 48 },
  tile: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
    borderRadius: nativeDefault.radii.sm,
    overflow: "hidden",
  },
  tileDisabled: { opacity: 0.5 },
  borderOverlay: null,
};
const rect = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_MUTED,
  borderRadius: nativeDefault.radii.sm,
};
obj2.borderOverlay = rect;
let closure_5 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileEditableTileBase.tsx");

export default function UserProfileEditableTileBase(variant) {
  let str = variant.variant;
  ({ onPress, accessibilityLabel, accessibilityValue } = variant);
  if (str === undefined) {
    str = "default";
  }
  let flag = variant.disabled;
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_5();
  const obj = {
    onPress,
    disabled: flag,
    accessibilityRole: "button",
    accessibilityLabel,
    accessibilityValue: { text: accessibilityValue },
    accessibilityHint: null,
    style: null,
    children: null,
  };
  const intl = util.intl;
  obj.accessibilityHint = intl.string(util.t["4lAcxv"]);
  items = [tmp.tile, tmp[str]];
  if (flag) {
    flag = tmp.tileDisabled;
  }
  items[2] = flag;
  obj.style = items;
  const items1 = [variant.children, React3(View, { style: tmp.borderOverlay, pointerEvents: "none" })];
  obj.children = items1;
  return React4(Pressables.PressableHighlight, obj);
}
