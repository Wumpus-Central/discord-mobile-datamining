// _runtime/metro/20050__.js
import baseFlatten from "../05592_baseFlatten.js";
import baseRest from "../08061_baseRest.js";
import _mod20051 from "20051__.js";
import baseDifference from "../20052_baseDifference.js";

export default baseRest((arg0, arg1) => {
  if (_mod20051(arg0)) {
    const tmpResult = baseDifference;
    let tmpResultResult = tmpResult(arg0, baseFlatten(arg1, 1, _mod20051, true));
    const tmpResult2 = baseFlatten;
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
