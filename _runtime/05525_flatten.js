// === Module 5525: flatten ===

// Module 5525 (flatten)
import baseFlatten from "baseFlatten" /* 5526 */;


export default function flatten(arg0) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  if (num) {
    items = baseFlatten(arg0, 1);
  } else {
    items = [];
  }
  return items;
};