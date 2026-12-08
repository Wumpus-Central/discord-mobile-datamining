// === Module 19846: ? ===

// Module 19846
import noop from "module_19" /* 19 */;

function useMemoOne(fn, items1) {
  closure_0 = fn;
  let inputs = items1;
  const ref1 = noop.useRef(noop.useState(() => ({ inputs, result: closure_0() }))[0]);
  if (!ref.current) {
    inputs = items1;
    if (items1) {
      inputs = ref1.current.inputs;
    }
    if (inputs) {
      const inputs1 = ref1.current.inputs;
      let flag = false;
      if (items1.length === inputs1.length) {
        let num = 0;
        flag = true;
        if (0 < items1.length) {
          flag = false;
          while (items1[num] === inputs1[num]) {
            let sum = num + 1;
            num = sum;
            flag = true;
            if (sum >= items1.length) {
              break;
            }
          }
        }
      }
      inputs = flag;
    }
    if (!Boolean(inputs)) {
      let obj2 = { inputs: items1, result: fn() };
    }
    items = [obj2];
    const effect = noop.useEffect(() => {
      ref.current = false;
      ref1.current = obj2;
    }, items);
    return obj2.result;
  }
  obj2 = ref1.current;
  ref = noop.useRef(true);
}
function useCallbackOne(arg0, items1) {
  closure_0 = arg0;
  return useMemoOne(() => closure_0, items1);
}

export const useCallback = useCallbackOne;
export { useCallbackOne };
export const useMemo = useMemoOne;
export { useMemoOne };