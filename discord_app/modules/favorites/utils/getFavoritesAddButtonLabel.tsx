// === Module 14042: getFavoritesAddButtonLabel ===

// Module 14042 (getFavoritesAddButtonLabel)
import util from "util" /* 1114 */;
import _modDef4034 from "module_4034" /* 4034 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/utils/getFavoritesAddButtonLabel.tsx");

export function getFavoritesAddButtonLabel(length) {
  if (length >= 2) {
    const intl2 = util.intl;
    const obj = { count: length };
    let formatToPlainStringResult = intl2.formatToPlainString(_modDef4034.LbCa8x, obj);
  } else {
    const intl = util.intl;
    formatToPlainStringResult = intl.string(_modDef4034.xKXcSu);
  }
  return formatToPlainStringResult;
}