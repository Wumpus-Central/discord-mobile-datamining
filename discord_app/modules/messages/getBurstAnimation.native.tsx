// discord_app/modules/messages/getBurstAnimation.native.tsx
import asyncGeneratorStepDefault from "../../../_runtime/00005_asyncGeneratorStep.js";

const items = [
  {
    load() {
      return closure_0(5358);
    },
  },
  {
    load() {
      return closure_0(5359);
    },
  },
  {
    load() {
      return closure_0(5360);
    },
  },
  {
    load() {
      return closure_0(5361);
    },
  },
  {
    load() {
      return closure_0(5362);
    },
  },
  {
    load() {
      return closure_0(5363);
    },
  },
  {
    load() {
      return closure_0(5364);
    },
  },
  {
    load() {
      return closure_0(5365);
    },
  },
  {
    load() {
      return closure_0(5366);
    },
  },
  {
    load() {
      return closure_0(5367);
    },
  },
  {
    load() {
      return closure_0(5368);
    },
  },
  {
    load() {
      return closure_0(5369);
    },
  },
  {
    load() {
      return closure_0(5370);
    },
  },
  {
    load() {
      return closure_0(5371);
    },
  },
  {
    load() {
      return closure_0(5372);
    },
  },
  {
    load() {
      return closure_0(5373);
    },
  },
  {
    load() {
      return closure_0(5374);
    },
  },
  {
    load() {
      return closure_0(5375);
    },
  },
];
const items1 = [
  {
    load() {
      return closure_0(5376);
    },
  },
  {
    load() {
      return closure_0(5377);
    },
  },
  {
    load() {
      return closure_0(5378);
    },
  },
  {
    load() {
      return closure_0(5379);
    },
  },
  {
    load() {
      return closure_0(5380);
    },
  },
  {
    load() {
      return closure_0(5381);
    },
  },
  {
    load() {
      return closure_0(5382);
    },
  },
  {
    load() {
      return closure_0(5383);
    },
  },
  {
    load() {
      return closure_0(5384);
    },
  },
  {
    load() {
      return closure_0(5385);
    },
  },
  {
    load() {
      return closure_0(5386);
    },
  },
  {
    load() {
      return closure_0(5387);
    },
  },
  {
    load() {
      return closure_0(5388);
    },
  },
  {
    load() {
      return closure_0(5389);
    },
  },
  {
    load() {
      return closure_0(5390);
    },
  },
  {
    load() {
      return closure_0(5391);
    },
  },
  {
    load() {
      return closure_0(5392);
    },
  },
  {
    load() {
      return closure_0(5393);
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
        return { value: "JSON", done: null };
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
            return { value: "formatToPlainString", done: null };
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
          burstAnimationHash = closure_0(5394).getBurstAnimationHash(
            "" + closure_132_0 + closure_132_1 + closure_132_2,
          );
          let loadResult = closure_5;
          if (closure_132_3) {
            let tmp6 = closure_2;
          } else {
            tmp6 = length;
          }
          closure_132_5 = tmp6[burstAnimationHash % length.length];
          const obj5 = closure_0(5394);
          loadResult = closure_132_5.load();
          const lottieJson = closure_0(1118).loadLottieJson(loadResult);
          c7 = 3;
          const obj = closure_0(1118);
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
