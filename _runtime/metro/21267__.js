// === Module 21267: ? ===

// Module 21267
import arrayReduce from "arrayReduce" /* 5691 */;
import words from "words" /* 21268 */;
import deburr from "deburr" /* 21272 */;

let closure_2 = RegExp("['\u2019]", "g");

export default function createCompounder(arg0) {
  closure_0 = arg0;
  return (arg0) => {
    const tmp = arrayReduce;
    const tmp2 = words;
    return tmp(tmp2(deburr(arg0).replace(closure_2, "")), closure_0, "");
  };
};