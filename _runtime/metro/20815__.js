// _runtime/metro/20815__.js
import arrayReduce from "../05518_arrayReduce.js";
import words from "../20816_words.js";
import deburr from "../20820_deburr.js";

let closure_2 = RegExp("['\u2019]", "g");

export default function createCompounder(arg0) {
  closure_0 = arg0;
  return (arg0) => {
    const tmp = arrayReduce;
    const tmp2 = words;
    return tmp(tmp2(deburr(arg0).replace(closure_2, "")), closure_0, "");
  };
}
