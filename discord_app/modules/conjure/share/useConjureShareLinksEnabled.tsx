// discord_app/modules/conjure/share/useConjureShareLinksEnabled.tsx
import ConjureActionCreators from "../projects/ConjureActionCreators.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function readShareLinksEnabled() {
  const self = this;
  const apply = closure_6.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_6 = async function _readShareLinksEnabled(arg0) {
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
          const obj5 = { value, done: true };
          return obj5;
        } else {
          closure_2 = tmp6;
          closure_130_0 = undefined;
          c4 = 1;
          const obj3 = ConjureActionCreators;
          c3 = 2;
          c5 = 1;
          const obj6 = {
            value: obj3.getProject(closure_0, closure_1, ConjureActionCreators.currentSession()),
            done: false,
          };
          return obj6;
        }
      } else if (1 === tmp6) {
        c4 = 0;
        c5 = 3;
        return { value: null, done: true };
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 0;
        c5 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } else {
        closure_130_0 = value;
        let tmp9 = null;
        if (closure_130_0.ok) {
          tmp9 = true === closure_130_0.body.share_links_enabled;
        }
        c4 = 0;
        c5 = 3;
        const obj = { value: tmp9, done: true };
        return obj;
      }
    } catch (tmp16) {
      if (tmp3 === c4) {
        c5 = tmp2;
        throw tmp16;
      } else {
        c3 = tmp;
      }
    }
  }
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/share/useConjureShareLinksEnabled.tsx");

export default function useConjureShareLinksEnabled(arg0) {
  closure_0 = arg0;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = true;
  }
  _slicedToArray = undefined;
  noop = undefined;
  const tmp = _slicedToArray(noop.useState(null), 2);
  _slicedToArray = tmp[1];
  const tmp2 = _slicedToArray(noop.useState(false), 2);
  asyncGeneratorStep = tmp2[1];
  noop = noop.useRef(0);
  items = [arg0, flag];
  const callback = noop.useCallback((arg0) => {
    ref.current = ref.current + 1;
    closure_2(arg0);
    closure_3(false);
  }, []);
  const effect = noop.useEffect(() => {
    closure_2 = async function _load() {
      if (v3 === 2) {
        v3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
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
          v3 = 2;
          if (0 === v1) {
            if (arg0 === 1) {
              v3 = 3;
              throw value;
            } else if (arg0 === 2) {
              v3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp5;
              closure_0 = tmp2;
              closure_128_0 = undefined;
              v1 = 1;
              v3 = 1;
              const obj4 = { value: readShareLinksEnabled(closure_0, signal.signal), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            v3 = 3;
            throw value;
          } else if (arg0 === 2) {
            v3 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            closure_128_0 = value;
            let aborted = closure_129_0.signal.aborted;
            if (!aborted) {
              aborted = ref.current !== closure_129_1;
            }
            if (aborted) {
              v3 = 3;
            } else if (null != closure_128_0) {
              v1(closure_128_0);
              v3(false);
            }
            v3(true);
          }
        } catch (tmp25) {
          v3 = tmp;
          throw tmp25;
        }
      }
    };
    if (flag) {
      const _AbortController = AbortController;
      const abortController = new AbortController();
      const sum = ref.current + 1;
      ref.current = sum;
      (function load() {
        const self = this;
        const apply = closure_2.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })();
      return () => abortController.abort();
    }
  }, items);
  let obj = { shareLinksEnabled: tmp[0], loadFailed: tmp2[0], setShareLinksEnabled: callback, reload: null };
  const items1 = [arg0];
  obj.reload = noop.useCallback(
    asyncGeneratorStep(async () => {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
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
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp5;
              closure_0 = tmp2;
              closure_128_0 = undefined;
              closure_128_1 = undefined;
              const sum = ref.current + 1;
              ref.current = sum;
              closure_128_0 = sum;
              c2 = 1;
              c3 = 1;
              const obj4 = { value: readShareLinksEnabled(closure_0), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            closure_128_1 = value;
            if (closure_129_4.current !== closure_128_0) {
              c3 = 3;
            } else if (null != closure_128_1) {
              closure_129_2(closure_128_1);
              closure_129_3(false);
            }
            closure_129_3(true);
          }
        } catch (tmp27) {
          c3 = tmp;
          throw tmp27;
        }
      }
    }),
    items1,
  );
  return obj;
}
