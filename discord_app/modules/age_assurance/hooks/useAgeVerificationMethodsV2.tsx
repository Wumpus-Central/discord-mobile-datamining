// discord_app/modules/age_assurance/hooks/useAgeVerificationMethodsV2.tsx
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AgeVerificationStore from "../AgeVerificationStore.tsx";

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/age_assurance/hooks/useAgeVerificationMethodsV2.tsx");

export function useAgeVerificationMethodsV2() {
  [tmp2, closure_0] = noop.useState(() => {
    let methodsV2 = closure_5.methodsV2;
    if (methodsV2 == null) {
      methodsV2 = [];
    }
    return methodsV2;
  });
  const tmp = _slicedToArray(
    noop.useState(() => {
      let methodsV2 = closure_5.methodsV2;
      if (methodsV2 == null) {
        methodsV2 = [];
      }
      return methodsV2;
    }),
    2,
  );
  [tmp4, dependencyMap] = noop.useState(() => closure_5.methodsV2FooterMessage);
  const tmp3 = _slicedToArray(
    noop.useState(() => closure_5.methodsV2FooterMessage),
    2,
  );
  [tmp6, asyncGeneratorStep] = noop.useState(() => closure_5.methodsV2OutageBannerMessage);
  const tmp7 = _slicedToArray(
    noop.useState(() => null == closure_5.methodsV2),
    2,
  );
  _slicedToArray = tmp7[1];
  const tmp8 = _slicedToArray(noop.useState(false), 2);
  noop = tmp8[1];
  closure_5 = noop.useRef(true);
  closure_0 = asyncGeneratorStep(async (arg0) => {
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp8 === 3) {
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
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_129_0 = undefined;
            const methodsV2 = closure_5.methodsV2;
            if (!closure_0) {
              if (null != methodsV2) {
                closure_0(methodsV2);
                tmp6(closure_5.methodsV2FooterMessage);
                tmp4(closure_5.methodsV2OutageBannerMessage);
                tmp62(false);
                v0(false);
                c6 = 3;
                const obj5 = { value: undefined, done: true };
                return obj5;
              }
            }
            tmp62(true);
            v0(false);
            v0 = 2;
            c5 = 3;
            c6 = 1;
            const obj6 = { value: closure_0(dependencyMap[4]).getAgeVerificationMethodsV2(), done: false };
            return obj6;
          }
        } else if (1 === tmp9) {
          v0 = 0;
          if (c5.current) {
            tmp62(false);
          }
          throw tmp62;
        } else {
          if (2 === tmp9) {
            v0 = 1;
            if (c5.current) {
              v0(true);
            }
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            v0 = 0;
            if (c5.current) {
              tmp62(false);
            }
            c6 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            closure_129_0 = value;
            if (c5.current) {
              closure_0(closure_129_0.methods);
              tmp6(closure_129_0.footerMessage);
              tmp4(closure_129_0.outageBannerMessage);
            }
            v0 = 1;
          }
          v0 = 0;
          if (c5.current) {
            tmp62(false);
          }
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp62) {
        if (tmp5 === v0) {
          c6 = tmp3;
          throw tmp62;
        } else if (tmp2 === tmp64) {
          c5 = tmp2;
        } else {
          c5 = tmp;
        }
      }
    }
  });
  const callback = noop.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, []);
  items = [callback];
  const effect = noop.useEffect(() => {
    closure_5.current = true;
    callback(false);
    return () => {
      closure_1_5.current = false;
    };
  }, items);
  let obj = {
    loading: tmp7[0],
    error: tmp8[0],
    methods: tmp2,
    footerMessage: tmp4,
    outageBannerMessage: tmp6,
    refetch: null,
  };
  const items1 = [callback];
  obj.refetch = noop.useCallback(() => {
    callback(true);
  }, items1);
  return obj;
}
