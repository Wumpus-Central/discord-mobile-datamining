// discord_app/modules/conjure/preview/useConjureAuthorizePreviewWidget.tsx
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/useConjureAuthorizePreviewWidget.tsx");

export default function useConjureAuthorizePreviewWidget(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  [pending, asyncGeneratorStep] = noop.useState(false);
  const tmp3 = _slicedToArray(noop.useState(false), 2);
  _slicedToArray = tmp3[1];
  noop = noop.useRef(true);
  const effect = noop.useEffect(() => {
    closure_5.current = true;
    return () => {
      closure_1_5.current = false;
    };
  }, []);
  items = [arg1, pending, arg0];
  return {
    pending,
    failed: tmp3[0],
    authorize: noop.useCallback(
      asyncGeneratorStep(async () => {
        if (c4 === 2) {
          c4 = 3;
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
            c4 = 2;
            if (0 === c3) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else if (first) {
                c4 = 3;
              } else {
                v2(true);
                v3(false);
                dependencyMap = 1;
                c3 = 3;
                c4 = 1;
                const obj4 = { value: closure_0(7813).installConjureProjectForCollaborator(closure_0), done: false };
                return obj4;
              }
            } else if (1 === tmp7) {
              dependencyMap = 0;
              if (closure_129_5.current) {
                closure_129_4(true);
                closure_129_3(false);
              }
              c4 = 3;
              const obj5 = { value: undefined, done: true };
              return obj5;
            } else if (2 === tmp7) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 !== 2) {
                closure_0(value);
                if (closure_129_5.current) {
                  closure_129_3(false);
                }
              }
            } else if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              dependencyMap = 0;
              c4 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              dependencyMap = 0;
              closure_0 = tmp3(15090);
              c3 = 2;
              c4 = 1;
              const obj8 = { value: closure_0(15089).refreshApplicationWidget(closure_129_1), done: false };
              return obj8;
            }
            c4 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } catch (tmp36) {
            if (tmp4 === dependencyMap) {
              c4 = tmp2;
              throw tmp36;
            } else {
              c3 = tmp;
            }
          }
        }
      }),
      items,
    ),
  };
}
