// === Module 1471: availableTypedArrays ===

// Module 1471 (availableTypedArrays)
import _mod1472 from "module_1472" /* 1472 */;

if (typeof globalThis !== "undefined") {
  const global = globalThis;
}

export default function availableTypedArrays() {
  items = [];
  for (let num = 0; num < _mod1472.length; num = num + 1) {
    if (typeof global[_mod1472[num]] === "function") {
      items[items.length] = _mod1472[num];
    }
  }
  return items;
};