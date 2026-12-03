// === Module 19440: conjureAppSlotsLeftLabel ===

// Module 19440 (conjureAppSlotsLeftLabel)
import util from "util" /* 1112 */;
import _modDef4356 from "module_4356" /* 4356 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/conjureAppSlotsLeftLabel.tsx");

export function conjureAppSlotsLeftLabel(count) {
  if (0 === count) {
    const intl2 = util.intl;
    let stringResult = intl2.string(_modDef4356.s28pGG);
  } else {
    const intl = util.intl;
    const obj = { count };
    stringResult = intl.formatToPlainString(_modDef4356.Wy5aK4, obj);
  }
  return stringResult;
}