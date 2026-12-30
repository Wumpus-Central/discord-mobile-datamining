// === Module 16868: sum ===

// Module 16868 (sum)
import _mod16853 from "module_16853" /* 16853 */;

let c0 = 0;
let closure_1 = Math.random();
let closure_2 = _mod16853(1.toString);

export default (arg0) => {
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  const sum = c0 + 1;
  c0 = sum;
  return `Symbol(${str}` + ")_" + closure_2(sum + closure_1, 36);
};