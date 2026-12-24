// === Module 7883: getIconColorOnRoleColor ===

// Module 7883 (getIconColorOnRoleColor)
import nativeDefault from "native" /* 575 */;
import getHigherContrastColor from "getHigherContrastColor" /* 7884 */;

require = fn;
const WHITE = nativeDefault.unsafe_rawColors.WHITE;
const PRIMARY_630 = nativeDefault.unsafe_rawColors.PRIMARY_630;
const size = fn(2);
const result = size.fileFinishedImporting("modules/roles/native/getIconColorOnRoleColor.tsx");

export function getIconColorOnRoleColor(colorString) {
  const obj2 = { backgroundColor: colorString, colors: null };
  items = [WHITE, PRIMARY_630];
  obj2.colors = items;
  return getHigherContrastColor.getHigherContrastColor(obj2);
}