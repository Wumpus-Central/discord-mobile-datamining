// === Module 20843: ? ===

// Module 20843
import arrayReduce from "arrayReduce" /* 5539 */;
import words from "words" /* 20844 */;
import deburr from "deburr" /* 20848 */;

let closure_2 = RegExp("['\u2019]", "g");

export default function createCompounder(arg0) {
  closure_0 = arg0;
  return (arg0) => {
    const tmp = arrayReduce;
    const tmp2 = words;
    return tmp(tmp2(deburr(arg0).replace(closure_2, "")), closure_0, "");
  };
};