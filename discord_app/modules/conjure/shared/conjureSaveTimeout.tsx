// discord_app/modules/conjure/shared/conjureSaveTimeout.tsx
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

function answered() {
  const self = this;
  const apply = closure_2.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_2 = async function _answered() {
  c2 = 0;
  c3 = 0;
  return (async (arg0) => {
    obj4 = { answered: true };
    await value;
    obj4.value = value;
    return obj4;
  })();
};
let closure_3 = async function _awaitConjureSaveAnswer(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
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
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_3 = tmp3;
          closure_2 = tmp7;
          closure_130_1 = undefined;
          closure_130_0 = closure_0;
          let num8 = closure_1;
          if (closure_1 === undefined) {
            num8 = 15000;
          }
          closure_130_1 = num8;
          closure_130_2 = undefined;
          closure_130_3 = undefined;
          c6 = 1;
          c7 = 1;
          return { value: "format", done: null };
        }
      } else if (1 === tmp7) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else if (null == closure_130_1) {
          c7 = 3;
          const obj5 = { value: closure_131_1(closure_130_0), done: true };
          return obj5;
        } else {
          const promise = new Promise((arg0) => {
            closure_0 = arg0;
            const timeout = setTimeout(() => closure_0({ answered: false }), closure_1_1);
          });
          closure_130_3 = promise;
          c5 = 1;
          items = [closure_131_1(closure_130_0), closure_130_3];
          c6 = 3;
          c7 = 1;
          const obj6 = { value: Promise.race(items), done: false };
          return obj6;
        }
      } else if (2 === tmp7) {
        c5 = 0;
        const _clearTimeout3 = clearTimeout;
        clearTimeout(closure_130_2);
        throw closure_4;
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 0;
        const _clearTimeout2 = clearTimeout;
        clearTimeout(closure_130_2);
        c7 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } else {
        c5 = 0;
        const _clearTimeout = clearTimeout;
        clearTimeout(closure_130_2);
        c7 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp24) {
      closure_4 = tmp24;
      if (tmp4 === c5) {
        c7 = tmp2;
        throw tmp24;
      } else {
        c6 = tmp;
      }
    }
  }
};
let closure_4 = async function _handleLateConjureSave() {
  closure_1 = arg1;
  c3 = 0;
  c5 = 0;
  c4 = 0;
  return (async (arg0, value) => {
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp5 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c5 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_2 = tmp6;
            closure_130_0 = closure_1;
            closure_130_1 = undefined;
            c4 = 1;
            c3 = 2;
            c5 = 1;
            const obj4 = { value, done: false };
            return obj4;
          }
        } else if (1 === tmp6) {
          c4 = 0;
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c5 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          closure_130_1 = value;
          c4 = 0;
          closure_130_0(closure_130_1);
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp12) {
        if (tmp3 === c4) {
          c5 = tmp2;
          throw tmp12;
        } else {
          c3 = tmp;
        }
      }
    }
  })();
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/shared/conjureSaveTimeout.tsx");

export const CONJURE_SAVE_ANSWER_TIMEOUT_MS = 15000;
export function awaitConjureSaveAnswer() {
  const self = this;
  const apply = closure_3.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function handleLateConjureSave() {
  const self = this;
  const apply = closure_4.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
