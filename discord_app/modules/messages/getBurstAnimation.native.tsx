// discord_app/modules/messages/getBurstAnimation.native.tsx
import asyncGeneratorStepDefault from "../../../_runtime/00005_asyncGeneratorStep.js";

const items = [
  {
    load() {
      return closure_0(5146);
    },
  },
  {
    load() {
      return closure_0(5147);
    },
  },
  {
    load() {
      return closure_0(5148);
    },
  },
  {
    load() {
      return closure_0(5149);
    },
  },
  {
    load() {
      return closure_0(5150);
    },
  },
  {
    load() {
      return closure_0(5151);
    },
  },
  {
    load() {
      return closure_0(5152);
    },
  },
  {
    load() {
      return closure_0(5153);
    },
  },
  {
    load() {
      return closure_0(5154);
    },
  },
  {
    load() {
      return closure_0(5155);
    },
  },
  {
    load() {
      return closure_0(5156);
    },
  },
  {
    load() {
      return closure_0(5157);
    },
  },
  {
    load() {
      return closure_0(5158);
    },
  },
  {
    load() {
      return closure_0(5159);
    },
  },
  {
    load() {
      return closure_0(5160);
    },
  },
  {
    load() {
      return closure_0(5161);
    },
  },
  {
    load() {
      return closure_0(5162);
    },
  },
  {
    load() {
      return closure_0(5163);
    },
  },
];
const items1 = [
  {
    load() {
      return closure_0(5164);
    },
  },
  {
    load() {
      return closure_0(5165);
    },
  },
  {
    load() {
      return closure_0(5166);
    },
  },
  {
    load() {
      return closure_0(5167);
    },
  },
  {
    load() {
      return closure_0(5168);
    },
  },
  {
    load() {
      return closure_0(5169);
    },
  },
  {
    load() {
      return closure_0(5170);
    },
  },
  {
    load() {
      return closure_0(5171);
    },
  },
  {
    load() {
      return closure_0(5172);
    },
  },
  {
    load() {
      return closure_0(5173);
    },
  },
  {
    load() {
      return closure_0(5174);
    },
  },
  {
    load() {
      return closure_0(5175);
    },
  },
  {
    load() {
      return closure_0(5176);
    },
  },
  {
    load() {
      return closure_0(5177);
    },
  },
  {
    load() {
      return closure_0(5178);
    },
  },
  {
    load() {
      return closure_0(5179);
    },
  },
  {
    load() {
      return closure_0(5180);
    },
  },
  {
    load() {
      return closure_0(5181);
    },
  },
];
let closure_0 = asyncGeneratorStepDefault((arg0, arg1, arg2) => {
  closure_0 = arg0;
  dependencyMap = arg1;
  closure_2 = arg2;
  c6 = 0;
  c7 = 0;
  const iter = (function* (arg0, value, arg2) {
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "JSON" };
      }
    } else {
      try {
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_5 = tmp5;
            closure_4 = tmp2;
            closure_132_3 = undefined;
            closure_132_0 = closure_0;
            closure_132_1 = dependencyMap;
            closure_132_2 = closure_2;
            let flag = length;
            if (length === undefined) {
              flag = false;
            }
            closure_132_3 = flag;
            let burstAnimationHash;
            closure_132_5 = undefined;
            c6 = 1;
            c7 = 1;
            return { value: "formatToPlainString", done: true };
          }
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          const _HermesInternal = HermesInternal;
          burstAnimationHash = closure_0(5182).getBurstAnimationHash(
            "" + closure_132_0 + closure_132_1 + closure_132_2,
          );
          let loadResult = closure_5;
          if (closure_132_3) {
            let tmp6 = closure_2;
          } else {
            tmp6 = length;
          }
          closure_132_5 = tmp6[burstAnimationHash % length.length];
          const obj5 = closure_0(5182);
          loadResult = closure_132_5.load();
          const lottieJson = closure_0(1117).loadLottieJson(loadResult);
          c7 = 3;
          const obj = closure_0(1117);
        }
      } catch (tmp20) {
        c7 = tmp;
        throw tmp20;
      }
    }
  })();
  iter.next();
  return iter;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/messages/getBurstAnimation.native.tsx");

export function getBurstAnimation() {
  const self = this;
  const apply = closure_0.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
