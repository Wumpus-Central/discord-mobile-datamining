// _runtime/metro/20790__.js
import arrayReduce from "../05541_arrayReduce.js";
import words from "../20791_words.js";
import deburr from "../20795_deburr.js";

let closure_2 = RegExp("['\u2019]", "g");

export default function createCompounder(arg0) {
  closure_0 = arg0;
  return (arg0) => {
    const tmp = arrayReduce;
    const tmp2 = words;
    return tmp(tmp2(deburr(arg0).replace(closure_2, "")), closure_0, "");
  };
}
