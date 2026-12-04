// === Module 20358: uniqWith ===

// Module 20358 (uniqWith)
import baseUniq from "baseUniq" /* 17814 */;


export default function uniqWith(arg0, fn) {
  if (typeof fn === "function") {
    const tmp = fn;
  }
  if (arg0) {
    if (arg0.length) {
      baseUniq(arg0, undefined, tmp);
    }
    return [];
  }
};