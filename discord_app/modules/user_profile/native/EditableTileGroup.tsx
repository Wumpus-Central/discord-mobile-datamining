// discord_app/modules/user_profile/native/EditableTileGroup.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5242);
let obj2 = { container: { gap: nativeDefault.space.PX_8 }, labelRow: null, tiles: null, tile: null };
let obj3 = { gap: nativeDefault.space.PX_8 };
obj2.labelRow = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
let obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.tiles = { flexDirection: "row", gap: nativeDefault.space.PX_8 };
obj2.tile = { flex: 1 };
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/EditableTileGroup.tsx");

export function EditableTileGroup(children) {
  let flag = children.showNitroIcon;
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_7();
  _require = tmp;
  const obj = { style: tmp.container, children: null };
  const obj2 = { style: tmp.labelRow, children: null };
  items = [
    closure_5(require("Text/Text").Text, {
      accessibilityRole: "header",
      variant: "body-sm/semibold",
      color: "text-strong",
      children: children.heading,
    }),
  ];
  if (flag) {
    const obj3 = { size: "xs", color: nativeDefault.colors.TEXT_STRONG, accessibilityLabel: null };
    const intl = tmp5(1113).intl;
    obj3.accessibilityLabel = intl.string(tmp5(1113).t["5AFxuK"]);
    flag = closure_5(tmp5(8759).NitroWheelIcon, obj3);
  }
  items[1] = flag;
  obj2.children = items;
  const items1 = [closure_6(View, obj2)];
  const obj4 = { style: tmp.tiles, children: null };
  const Children = noop.Children;
  obj4.children = Children.map(children.children, (children) => hasOwnProperty(View, { style: tile.tile, children }));
  items1[1] = closure_5(View, obj4);
  obj.children = items1;
  return closure_6(View, obj);
}
