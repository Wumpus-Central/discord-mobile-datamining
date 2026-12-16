// === Module 10598: DATA_LENGTH ===

// Module 10598 (DATA_LENGTH)
import _mod1660 from "module_1660" /* 1660 */;

const obj = { easeOutQuart: null };
const Easing = _mod1660.Easing;
obj.easeOutQuart = Easing.bezier(0.25, 1, 0.5, 1);

export const DATA_LENGTH = { SINGLE_ITEM: 1, [1]: "SINGLE_ITEM", DOUBLE_ITEM: 2, [2]: "DOUBLE_ITEM" };
export const Easing = obj;