// === Module 19258: allowConjureBotPermissions ===

// Module 19258 (allowConjureBotPermissions)
import ConjureActionCreators from "ConjureActionCreators" /* 7813 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7815 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;

require = fn;
let closure_5 = async function _allowConjureBotPermissions(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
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
          const obj4 = { value, done: true };
          return obj4;
        } else {
          c4 = 0;
          closure_5 = tmp2;
          closure_133_0 = closure_0;
          closure_133_1 = closure_1;
          closure_133_2 = undefined;
          closure_133_3 = undefined;
          closure_133_4 = undefined;
          const tmp47 = conjureBotPermissions;
          set = tmp47;
          dependencyMap = tmp47.conjurePendingBotPermissions;
          c6 = 1;
          c7 = 1;
          const obj5 = { value: ConjureActionCreators.approveConjureBotPermissions(closure_0, closure_1), done: false };
          return obj5;
        }
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c7 = 3;
        const obj6 = { value, done: true };
        return obj6;
      } else {
        closure_133_2 = dependencyMap(value);
        if (null == closure_133_2) {
          items = [];
        } else {
          items = closure_132_0(closure_132_2[2]).conjureBotPermissionNames(closure_133_2);
          const obj = closure_132_0(closure_132_2[2]);
        }
        set = new Set(items);
        closure_133_3 = set;
        const result = closure_132_0(closure_132_2[2]).conjureBotPermissionNames(closure_133_1);
        closure_133_4 = result.filter((item) => !set.has(item));
        if (0 !== closure_133_4.length) {
          const intl = closure_132_0(closure_132_2[4]).intl;
          const obj7 = { permissions: closure_133_4.join(", ") };
          closure_132_4(closure_133_0, intl.formatToPlainString(closure_132_1(closure_132_2[5]).vdTDw0, obj7));
        }
        c7 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp32) {
      c7 = tmp;
      throw tmp32;
    }
  }
};
const sendUserMessage = fn(7858).sendUserMessage;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/publish/allowConjureBotPermissions.tsx");

export default function allowConjureBotPermissions() {
  const self = this;
  const apply = closure_5.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
};