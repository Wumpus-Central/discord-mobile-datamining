// === Module 13815: getFavoritesAddButtonLabel ===

// Module 13815 (getFavoritesAddButtonLabel)
import util from "util" /* 1113 */;
import _modDef3925 from "module_3925" /* 3925 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/utils/getFavoritesAddButtonLabel.tsx");

export function getFavoritesAddButtonLabel(length) {
  if (length >= 2) {
    const intl2 = util.intl;
    const obj = { count: length };
    let formatToPlainStringResult = intl2.formatToPlainString(_modDef3925.LbCa8x, obj);
  } else {
    const intl = util.intl;
    formatToPlainStringResult = intl.string(_modDef3925.xKXcSu);
  }
  return formatToPlainStringResult;
}