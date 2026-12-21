// _runtime/metro/20156__.js
import baseFlatten from "../05580_baseFlatten.js";
import baseRest from "../08069_baseRest.js";
import _mod20157 from "20157__.js";
import baseDifference from "../20158_baseDifference.js";

export default baseRest((arg0, arg1) => {
  if (_mod20157(arg0)) {
    const tmpResult = baseDifference;
    let tmpResultResult = tmpResult(arg0, baseFlatten(arg1, 1, _mod20157, true));
    const tmpResult2 = baseFlatten;
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
