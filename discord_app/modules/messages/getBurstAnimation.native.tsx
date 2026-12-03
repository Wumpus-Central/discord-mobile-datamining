// discord_app/modules/messages/getBurstAnimation.native.tsx
import asyncGeneratorStepDefault from "../../../_runtime/00005_asyncGeneratorStep.js";

const items = [
  {
    load() {
      return closure_0(5111);
    },
  },
  {
    load() {
      return closure_0(5112);
    },
  },
  {
    load() {
      return closure_0(5113);
    },
  },
  {
    load() {
      return closure_0(5114);
    },
  },
  {
    load() {
      return closure_0(5115);
    },
  },
  {
    load() {
      return closure_0(5116);
    },
  },
  {
    load() {
      return closure_0(5117);
    },
  },
  {
    load() {
      return closure_0(5118);
    },
  },
  {
    load() {
      return closure_0(5119);
    },
  },
  {
    load() {
      return closure_0(5120);
    },
  },
  {
    load() {
      return closure_0(5121);
    },
  },
  {
    load() {
      return closure_0(5122);
    },
  },
  {
    load() {
      return closure_0(5123);
    },
  },
  {
    load() {
      return closure_0(5124);
    },
  },
  {
    load() {
      return closure_0(5125);
    },
  },
  {
    load() {
      return closure_0(5126);
    },
  },
  {
    load() {
      return closure_0(5127);
    },
  },
  {
    load() {
      return closure_0(5128);
    },
  },
];
const items1 = [
  {
    load() {
      return closure_0(5129);
    },
  },
  {
    load() {
      return closure_0(5130);
    },
  },
  {
    load() {
      return closure_0(5131);
    },
  },
  {
    load() {
      return closure_0(5132);
    },
  },
  {
    load() {
      return closure_0(5133);
    },
  },
  {
    load() {
      return closure_0(5134);
    },
  },
  {
    load() {
      return closure_0(5135);
    },
  },
  {
    load() {
      return closure_0(5136);
    },
  },
  {
    load() {
      return closure_0(5137);
    },
  },
  {
    load() {
      return closure_0(5138);
    },
  },
  {
    load() {
      return closure_0(5139);
    },
  },
  {
    load() {
      return closure_0(5140);
    },
  },
  {
    load() {
      return closure_0(5141);
    },
  },
  {
    load() {
      return closure_0(5142);
    },
  },
  {
    load() {
      return closure_0(5143);
    },
  },
  {
    load() {
      return closure_0(5144);
    },
  },
  {
    load() {
      return closure_0(5145);
    },
  },
  {
    load() {
      return closure_0(5146);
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
          burstAnimationHash = closure_0(5147).getBurstAnimationHash(
            "" + closure_132_0 + closure_132_1 + closure_132_2,
          );
          let loadResult = closure_5;
          if (closure_132_3) {
            let tmp6 = closure_2;
          } else {
            tmp6 = length;
          }
          closure_132_5 = tmp6[burstAnimationHash % length.length];
          const obj5 = closure_0(5147);
          loadResult = closure_132_5.load();
          const lottieJson = closure_0(1116).loadLottieJson(loadResult);
          c7 = 3;
          const obj = closure_0(1116);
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
