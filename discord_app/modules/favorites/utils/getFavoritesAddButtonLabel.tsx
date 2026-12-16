// === Module 13975: getFavoritesAddButtonLabel ===

// Module 13975 (getFavoritesAddButtonLabel)
import util from "util" /* 1114 */;
import _modDef4031 from "module_4031" /* 4031 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/utils/getFavoritesAddButtonLabel.tsx");

export function getFavoritesAddButtonLabel(length) {
  if (length >= 2) {
    const intl2 = util.intl;
    const obj = { count: length };
    let formatToPlainStringResult = intl2.formatToPlainString(_modDef4031.LbCa8x, obj);
  } else {
    const intl = util.intl;
    formatToPlainStringResult = intl.string(_modDef4031.xKXcSu);
  }
  return formatToPlainStringResult;
}