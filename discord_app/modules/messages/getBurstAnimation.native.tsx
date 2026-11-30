// discord_app/modules/messages/getBurstAnimation.native.tsx
import asyncGeneratorStepDefault from "../../../_runtime/00005_asyncGeneratorStep.js";

const items = [
  {
    load() {
      return closure_0(5004);
    },
  },
  {
    load() {
      return closure_0(5005);
    },
  },
  {
    load() {
      return closure_0(5006);
    },
  },
  {
    load() {
      return closure_0(5007);
    },
  },
  {
    load() {
      return closure_0(5008);
    },
  },
  {
    load() {
      return closure_0(5009);
    },
  },
  {
    load() {
      return closure_0(5010);
    },
  },
  {
    load() {
      return closure_0(5011);
    },
  },
  {
    load() {
      return closure_0(5012);
    },
  },
  {
    load() {
      return closure_0(5013);
    },
  },
  {
    load() {
      return closure_0(5014);
    },
  },
  {
    load() {
      return closure_0(5015);
    },
  },
  {
    load() {
      return closure_0(5016);
    },
  },
  {
    load() {
      return closure_0(5017);
    },
  },
  {
    load() {
      return closure_0(5018);
    },
  },
  {
    load() {
      return closure_0(5019);
    },
  },
  {
    load() {
      return closure_0(5020);
    },
  },
  {
    load() {
      return closure_0(5021);
    },
  },
];
const items1 = [
  {
    load() {
      return closure_0(5022);
    },
  },
  {
    load() {
      return closure_0(5023);
    },
  },
  {
    load() {
      return closure_0(5024);
    },
  },
  {
    load() {
      return closure_0(5025);
    },
  },
  {
    load() {
      return closure_0(5026);
    },
  },
  {
    load() {
      return closure_0(5027);
    },
  },
  {
    load() {
      return closure_0(5028);
    },
  },
  {
    load() {
      return closure_0(5029);
    },
  },
  {
    load() {
      return closure_0(5030);
    },
  },
  {
    load() {
      return closure_0(5031);
    },
  },
  {
    load() {
      return closure_0(5032);
    },
  },
  {
    load() {
      return closure_0(5033);
    },
  },
  {
    load() {
      return closure_0(5034);
    },
  },
  {
    load() {
      return closure_0(5035);
    },
  },
  {
    load() {
      return closure_0(5036);
    },
  },
  {
    load() {
      return closure_0(5037);
    },
  },
  {
    load() {
      return closure_0(5038);
    },
  },
  {
    load() {
      return closure_0(5039);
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
          burstAnimationHash = closure_0(5040).getBurstAnimationHash(
            "" + closure_132_0 + closure_132_1 + closure_132_2,
          );
          let loadResult = closure_5;
          if (closure_132_3) {
            let tmp6 = closure_2;
          } else {
            tmp6 = length;
          }
          closure_132_5 = tmp6[burstAnimationHash % length.length];
          const obj5 = closure_0(5040);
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
