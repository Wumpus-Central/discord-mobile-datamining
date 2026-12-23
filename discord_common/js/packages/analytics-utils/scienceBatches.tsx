// discord_common/js/packages/analytics-utils/scienceBatches.tsx
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

function jsonBytes(str) {
  if (obj.test(str)) {
    let num = 0;
    let num12 = 0;
    let num13 = 0;
    if (0 < length) {
      do {
        let charCodeAtResult = str.charCodeAt(num12);
        if (charCodeAtResult < 128) {
          let sum = num13 + 1;
          let tmp6 = num12;
        } else if (charCodeAtResult < 2048) {
          sum = num13 + 2;
          tmp6 = num12;
        } else {
          if (charCodeAtResult >= 55296) {
            if (charCodeAtResult <= 56319) {
              let sum1 = num12 + 1;
              if (sum1 < str.length) {
                if (str.charCodeAt(sum1) >= 56320) {
                  if (str.charCodeAt(sum1) <= 57343) {
                    sum = num13 + 4;
                    tmp6 = sum1;
                  }
                }
              }
            }
          }
          sum = num13 + 3;
          tmp6 = num12;
        }
        num12 = tmp6 + 1;
        num13 = sum;
        num = sum;
      } while (num12 < str.length);
    }
    return num;
  } else {
    return length;
  }
  obj = /[^\x20-\x7e]/;
}
let closure_3 = async function _submitScienceEventGroups(arg0, arg1, arg2) {
  dependencyMap = arg0;
  closure_1 = arg1;
  closure_2 = arg2;
  c6 = 0;
  c9 = 0;
  c8 = 0;
  return (async (arg0, value, arg2) => {
    if (c9 === 2) {
      c9 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      while (true) {
        c9 = 2;
        let tmp4 = c6;
        if (0 === c6) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c9 = 3;
            let obj3 = { value, done: true };
            return obj3;
          } else {
            closure_5 = tmp;
            closure_133_0 = closure_1;
            closure_133_1 = closure_2;
            closure_133_2 = undefined;
            closure_4 = dependencyMap;
            closure_3 = dependencyMap[Symbol.iterator]();
          }
        } else if (1 === tmp4) {
          c8 = 0;
          closure_3.return();
          throw closure_1_7;
        } else if (2 === tmp4) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 0;
            closure_3.return();
            c9 = 3;
            let obj4 = { value, done: true };
            return obj4;
          } else {
            c6 = 3;
            c9 = 1;
            let obj5 = { value: closure_133_1(closure_133_2), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 0;
          closure_3.return();
          c9 = 3;
          let obj = { value, done: true };
          return obj;
        } else {
          c8 = 0;
        }
        if (closure_3 === undefined) {
          c9 = 3;
          return { value: "JSON", done: null };
        } else {
          c8 = 1;
          closure_133_2 = tmp15;
          c6 = 2;
          c9 = 1;
          let obj6 = { value: closure_133_0(closure_133_2), done: false };
          return obj6;
        }
      }
    }
  })();
};
let c1 = 1572864;
const size = fn(2);
const result = size.fileFinishedImporting("../discord_common/js/packages/analytics-utils/scienceBatches.tsx");

export const MAX_SCIENCE_BATCH_BYTES = 1572864;
export function scienceBatches(mapped, analyticsToken, fn) {
  function finish() {
    items.push({ events: items3, body: "" + closure_0 + items4.join(",") + "]}", bytes: sum });
  }
  const json = JSON.stringify({ token: analyticsToken, events: [] });
  closure_0 = json.slice(0, -2);
  const tmp = jsonBytes(json);
  items = [];
  const items1 = [];
  let arr4 = items1;
  let items3 = items1;
  const items2 = [];
  let arr6 = items2;
  let items4 = items2;
  let tmp2 = tmp;
  let sum = tmp;
  const iter = mapped[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp4 = nextResult;
    let _JSON = JSON;
    let json1 = JSON.stringify(nextResult);
    let tmp6 = json1;
    let tmp8 = jsonBytes(json1);
    let tmp9 = tmp8;
    if (tmp + tmp8 > c1) {
      let tmp25 = fn(tmp4);
    } else {
      let num = 1;
      if (0 === arr4.length) {
        num = 0;
      }
      if (tmp2 + num + tmp9 > tmp10) {
        let finishResult = finish();
        items3 = [];
        arr4 = items3;
        items4 = [];
        arr6 = items4;
        tmp2 = tmp;
        sum = tmp;
      }
      let num2 = 1;
      if (0 === arr4.length) {
        num2 = 0;
      }
      sum = tmp2 + (num2 + tmp9);
      tmp2 = sum;
      let arr = arr4.push(tmp4);
      let arr2 = arr6.push(tmp6);
    }
    continue;
  }
  if (arr4.length > 0) {
    finish();
  }
  return items;
}
export function submitScienceEventGroups() {
  const self = this;
  const apply = closure_3.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
