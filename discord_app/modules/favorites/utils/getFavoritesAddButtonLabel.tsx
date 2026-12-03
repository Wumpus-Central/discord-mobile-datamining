// === Module 13615: getFavoritesAddButtonLabel ===

// Module 13615 (getFavoritesAddButtonLabel)
import util from "util" /* 1112 */;
import _modDef3935 from "module_3935" /* 3935 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/utils/getFavoritesAddButtonLabel.tsx");

export function getFavoritesAddButtonLabel(length) {
  if (length >= 2) {
    const intl2 = util.intl;
    const obj = { count: length };
    let formatToPlainStringResult = intl2.formatToPlainString(_modDef3935.LbCa8x, obj);
  } else {
    const intl = util.intl;
    formatToPlainStringResult = intl.string(_modDef3935.xKXcSu);
  }
  return formatToPlainStringResult;
}