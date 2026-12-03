// === Module 7969: ? ===

// Module 7969
import _mod514 from "module_514" /* 514 */;
import baseIteratee from "baseIteratee" /* 583 */;
import arrayAggregator from "arrayAggregator" /* 7970 */;
import baseAggregator from "baseAggregator" /* 7971 */;


export default function createAggregator(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  return (arg0, arg1) => {
    if (_mod514(arg0)) {
      let tmpResult = arrayAggregator;
    } else {
      tmpResult = baseAggregator;
    }
    return tmpResult(arg0, closure_0, baseIteratee(arg1, 2), closure_1 ? closure_1() : {});
  };
};