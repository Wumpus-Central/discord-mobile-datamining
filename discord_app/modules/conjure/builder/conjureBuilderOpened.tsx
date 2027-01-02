// === Module 19651: conjureBuilderOpened ===

// Module 19651 (conjureBuilderOpened)
import v1 from "v1" /* 1273 */;
import ConjureAnalytics from "ConjureAnalytics" /* 11069 */;
import conjureBuilderPresence2 from "conjureBuilderPresence" /* 19652 */;
import noop from "module_19" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;

const require = globalThis.__r;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/builder/conjureBuilderOpened.tsx");

export function useTrackConjureBuilderOpened(projectId1) {
  _require = projectId1;
  let str = entryPoint;
  if (entryPoint === undefined) {
    str = "unknown";
  }
  dependencyMap = arg2;
  let ref;
  items = [ref];
  const items1 = [projectId1];
  const stateFromStores = require("initialize").useStateFromStores(items, () => {
    let tmp2 = null != closure_0;
    if (tmp2) {
      tmp2 = null != ConjureProjectStore.getProject(tmp);
    }
    return tmp2;
  }, items1);
  ref = stateFromStores.useRef(null);
  const callback = stateFromStores.useCallback((arg0) => {
    const current = ref.current;
    if (current != null) {
      current.end(arg0);
    }
    ref.current = null;
  }, []);
  const tmp3 = str(7511)((arg0) => {
    const conjureBuilderPresence = conjureBuilderPresence2.getConjureBuilderPresence();
    if (null != arg0) {
      let tmp10 = callback(arg0);
    } else if ("away" === conjureBuilderPresence) {
      tmp10 = callback("background");
    } else {
      if (null != closure_0) {
        let tmp4;
        if (dependencyMap != null) {
          tmp4 = dependencyMap();
        }
        if (false !== tmp4) {
          const current2 = ref.current;
          let projectId;
          if (current2 != null) {
            projectId = current2.projectId;
          }
          if (projectId !== tmp14) {
            callback("project_switch");
          }
          if (tmp8) {
            if (ref.current == null) {
              closure_0 = tmp14;
              closure_1 = str;
              const v4Result = v1.v4();
              dependencyMap = v4Result;
              const _Date = Date;
              closure_3 = Date.now();
              c4 = null;
              closure_5 = 0;
              const tmpResult = v1;
              let result = ConjureAnalytics.trackConjureBuilderOpened(tmp14, str, v4Result);
              const obj2 = {
                projectId: tmp14,
                setActive(arg0) {
                            const timestamp = Date.now();
                            if (null != c4) {
                              const _Math = Math;
                              closure_5 = closure_5 + Math.max(0, timestamp - c4);
                            }
                            let tmp4 = null;
                            if (arg0) {
                              tmp4 = timestamp;
                            }
                            c4 = tmp4;
                          },
                end(close_reason) {
                            if (null != c4) {
                              const _Math = Math;
                              closure_5 = closure_5 + Math.max(0, tmp - c4);
                            }
                            c4 = null;
                            const bound = Math.max(0, Date.now() - closure_3);
                            const obj = closure_0(v4Result[3]);
                            const result = obj.trackConjureBuilderSessionEnded(closure_0, closure_1, v4Result, { duration_ms: bound, active_duration_ms: Math.min(closure_5, bound), close_reason });
                          }
              };
              ref.current = obj2;
              const tmpResult2 = ConjureAnalytics;
            }
            const current = ref.current;
            current.setActive("active" === conjureBuilderPresence);
          }
          tmp8 = null != ref.current || stateFromStores;
        }
      }
      tmp10 = callback("unmount");
    }
    return tmp10;
  });
  closure_6 = tmp3;
  const items2 = [tmp3, projectId1, stateFromStores];
  const effect = stateFromStores.useEffect(() => closure_6(), items2);
  const items3 = [tmp3, callback];
  const effect1 = stateFromStores.useEffect(() => {
    projectId1 = projectId1(19652).subscribeConjureBuilderPresence(closure_6);
    return () => {
      closure_0();
      callback("unmount");
    };
  }, items3);
  return stateFromStores.useCallback((arg0) => {
    const current = ref.current;
    let projectId;
    if (current != null) {
      projectId = current.projectId;
    }
    return projectId === arg0;
  }, []);
}