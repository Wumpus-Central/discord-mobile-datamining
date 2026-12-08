// === Module 20649: ? ===

// Module 20649
import arrayReduce from "arrayReduce" /* 5489 */;
import words from "words" /* 20650 */;
import deburr from "deburr" /* 20654 */;

let closure_2 = RegExp("['\u2019]", "g");

export default function createCompounder(arg0) {
  closure_0 = arg0;
  return (arg0) => {
    const tmp = arrayReduce;
    const tmp2 = words;
    return tmp(tmp2(deburr(arg0).replace(closure_2, "")), closure_0, "");
  };
};