// === Module 16171: ? ===

// Module 16171
import _mod16151 from "module_16151" /* 16151 */;
import _mod16172 from "module_16172" /* 16172 */;

let tmp = _mod16151.process && _mod16151.process.versions;
if (!tmp) {
  tmp = _mod16151.Deno && _mod16151.Deno.version;
  const tmp2 = _mod16151.Deno && _mod16151.Deno.version;
}
let str = tmp;
if (tmp) {
  str = tmp.v8;
}
let tmp3;
if (str) {
  const parts = str.split(".");
  if (parts[0] <= 0) {
    let num3 = +parts[0] + parts[1];
  } else {
    num3 = 1;
  }
  tmp3 = num3;
  let tmp4 = parts;
}
let _module = !tmp3;
if (!tmp3) {
  _module = _mod16172;
}
if (_module) {
  const match = _mod16172.match(/Edge\/(\d+)/);
  let tmp8 = !match;
  if (match) {
    tmp8 = match[1] >= 74;
  }
  _module = tmp8;
  tmp4 = match;
}
if (_module) {
  _module = _mod16172.match(/Chrome\/(\d+)/);
  tmp4 = _module;
}
if (_module) {
  tmp3 = +tmp4[1];
}

export default tmp3;