// === Module 20802: uniqWith ===

// Module 20802 (uniqWith)
import baseUniq from "baseUniq" /* 16286 */;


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