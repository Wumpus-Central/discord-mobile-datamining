// === Module 13872: getFavoritesAddButtonLabel ===

// Module 13872 (getFavoritesAddButtonLabel)
import util from "util" /* 1113 */;
import _modDef3961 from "module_3961" /* 3961 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/utils/getFavoritesAddButtonLabel.tsx");

export function getFavoritesAddButtonLabel(length) {
  if (length >= 2) {
    const intl2 = util.intl;
    const obj = { count: length };
    let formatToPlainStringResult = intl2.formatToPlainString(_modDef3961.LbCa8x, obj);
  } else {
    const intl = util.intl;
    formatToPlainStringResult = intl.string(_modDef3961.xKXcSu);
  }
  return formatToPlainStringResult;
}