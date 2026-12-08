// discord_app/design/components/Icon/native/redesign/generated/SoundboardNewIcon.tsx
import nativeDefault from "../../../../../../../discord_common/js/packages/tokens/native.tsx";
import BaseIconImage from "../../BaseIconImage.tsx";
import _mod18686 from "../../../../../../../_runtime/metro/18686__.js";
import _mod18687 from "../../../../../../../_runtime/metro/18687__.js";
import noop from "../../../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Icon/native/redesign/generated/SoundboardNewIcon.tsx");

export function SoundboardNewIcon(secondaryColor) {
  ({ style, color } = secondaryColor);
  if (color === undefined) {
    color = nativeDefault.colors.INTERACTIVE_ICON_DEFAULT;
  }
  let ICON_BRAND = secondaryColor.secondaryColor;
  if (ICON_BRAND === undefined) {
    ICON_BRAND = nativeDefault.colors.ICON_BRAND;
  }
  const merged = Object.assign(secondaryColor, Object.assign({ style: 0, color: 0, secondaryColor: 0 }));
  const obj = { children: null };
  const merged1 = Object.assign(merged);
  items = [React4(BaseIconImage.BaseIconImage, { source: _mod18686, color, style })];
  const obj3 = { source: _mod18687, color: ICON_BRAND, style: null };
  const items1 = [style];
  const items2 = [];
  items2[HermesBuiltin.arraySpread(items1.flat(), 0)] = { position: "absolute", top: 0 };
  obj3.style = items2;
  const merged2 = Object.assign(merged);
  items[1] = React4(BaseIconImage.BaseIconImage, obj3);
  obj.children = items;
  return hasOwnProperty(View, obj);
}
