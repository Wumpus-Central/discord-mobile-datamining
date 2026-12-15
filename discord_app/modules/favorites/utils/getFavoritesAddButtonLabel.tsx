// === Module 13966: getFavoritesAddButtonLabel ===

// Module 13966 (getFavoritesAddButtonLabel)
import util from "util" /* 1113 */;
import _modDef4023 from "module_4023" /* 4023 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/utils/getFavoritesAddButtonLabel.tsx");

export function getFavoritesAddButtonLabel(length) {
  if (length >= 2) {
    const intl2 = util.intl;
    const obj = { count: length };
    let formatToPlainStringResult = intl2.formatToPlainString(_modDef4023.LbCa8x, obj);
  } else {
    const intl = util.intl;
    formatToPlainStringResult = intl.string(_modDef4023.xKXcSu);
  }
  return formatToPlainStringResult;
}