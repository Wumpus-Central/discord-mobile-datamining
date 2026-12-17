// _runtime/metro/20106__.js
import baseFlatten from "../05603_baseFlatten.js";
import baseRest from "../08083_baseRest.js";
import _mod20107 from "20107__.js";
import baseDifference from "../20108_baseDifference.js";

export default baseRest((arg0, arg1) => {
  if (_mod20107(arg0)) {
    const tmpResult = baseDifference;
    let tmpResultResult = tmpResult(arg0, baseFlatten(arg1, 1, _mod20107, true));
    const tmpResult2 = baseFlatten;
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
