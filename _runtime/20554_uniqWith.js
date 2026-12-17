// === Module 20554: uniqWith ===

// Module 20554 (uniqWith)
import baseUniq from "baseUniq" /* 15818 */;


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