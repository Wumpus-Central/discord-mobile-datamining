// === Module 1473: availableTypedArrays ===

// Module 1473 (availableTypedArrays)
import _mod1474 from "module_1474" /* 1474 */;

if (typeof globalThis !== "undefined") {
  const global = globalThis;
}

export default function availableTypedArrays() {
  items = [];
  for (let num = 0; num < _mod1474.length; num = num + 1) {
    if (typeof global[_mod1474[num]] === "function") {
      items[items.length] = _mod1474[num];
    }
  }
  return items;
};