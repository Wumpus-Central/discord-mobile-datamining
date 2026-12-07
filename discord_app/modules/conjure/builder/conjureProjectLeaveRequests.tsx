// === Module 10795: conjureProjectLeaveRequests ===

// Module 10795 (conjureProjectLeaveRequests)
import noop from "module_19" /* 19 */;

const set = new Set();
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/conjureProjectLeaveRequests.tsx");

export function requestConjureProjectLeave(id, arg1) {
  items = [...set];
  for (const item10011 of items) {
    let item10011Result = item10011(arg0, arg1);
    continue;
  }
}
export function useConjureProjectLeaveRequests(projectId, current) {
  noop = projectId;
  closure_2 = noop.useRef(current);
  const layoutEffect = noop.useLayoutEffect(() => {
    closure_2.current = current;
  });
  items = [projectId];
  const effect = noop.useEffect(() => {
    function listener(arg0, AUTO_DISMISS) {
      if (arg0 === listener) {
        ref.current(AUTO_DISMISS);
      }
    }
    current.add(listener);
    return () => {
      set.delete(listener);
    };
  }, items);
}