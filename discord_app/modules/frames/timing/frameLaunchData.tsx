// discord_app/modules/frames/timing/frameLaunchData.tsx
import loadEmbeddedAppCSPForLaunchDefault from "../../embedded_apps/csp/loadEmbeddedAppCSPForLaunch.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import ApplicationStore from "../../applications/ApplicationStore.tsx";

const require = globalThis.__r;

const require = fn;
let obj = {};
obj[fn(7906).EmbeddedAppCSPSource.SKIPPED] = fn(7915).StepStatus.SKIPPED;
obj[fn(7906).EmbeddedAppCSPSource.CACHED] = fn(7915).StepStatus.CACHED;
obj[fn(7906).EmbeddedAppCSPSource.IN_FLIGHT] = fn(7915).StepStatus.IN_FLIGHT;
obj[fn(7906).EmbeddedAppCSPSource.FETCHED] = fn(7915).StepStatus.OK;
obj[fn(7906).EmbeddedAppCSPSource.HOVER_PREFETCHED] = fn(7915).StepStatus.HOVER_PREFETCHED;
obj[fn(7906).EmbeddedAppCSPSource.HOVER_IN_FLIGHT] = fn(7915).StepStatus.HOVER_IN_FLIGHT;
const size = fn(2);
const result = size.fileFinishedImporting("modules/frames/timing/frameLaunchData.tsx");

export function loadLaunchCSP(span, arg1, arg2) {
  closure_1 = arg2;
  _require = asyncGeneratorStep(async (arg0) => {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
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
          } else {
            closure_2 = tmp5;
            closure_1 = tmp2;
            closure_129_0 = closure_0;
            closure_129_1 = undefined;
            c3 = 1;
            c4 = 1;
            const obj4 = { value: loadEmbeddedAppCSPForLaunchDefault(closure_0, closure_1), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          closure_129_1 = value;
          closure_129_0.setStatus(closure_2_5[closure_129_1]);
          c4 = 3;
          return { value: "JSON", done: "+95" };
        }
      } catch (tmp17) {
        c4 = tmp;
        throw tmp17;
      }
    }
  });
  return span.span(require("FrameLaunchTimingTypes").LaunchStep.CSP, function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  });
}
export function prefetchLaunchTicket(NOOP_FRAME_LAUNCH_TIMING, applicationId, conjurePreviewSurface) {
  closure_1 = conjurePreviewSurface;
  _require = asyncGeneratorStep(async (arg0) => {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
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
          } else {
            closure_2 = tmp5;
            closure_129_0 = closure_0;
            const tmp21 = tmp2(5488)(tmp2);
            c3 = 1;
            c4 = 1;
            const obj4 = { value: closure_0(7916).prefetchProxyTicket(closure_0, tmp21, tmp2.type), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          if (value.alreadyPrefetched) {
            closure_129_0.setStatus(closure_0(7915).StepStatus.PREFETCHED);
          }
          c4 = 3;
          return { value: "JSON", done: "+95" };
        }
      } catch (tmp12) {
        c4 = tmp;
        throw tmp12;
      }
    }
  });
  const spanResult = NOOP_FRAME_LAUNCH_TIMING.span(
    require("FrameLaunchTimingTypes").LaunchStep.PROXY_TICKET,
    function () {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    },
  );
  require("utils/FunctionUtils").ignoreErrors(spanResult);
}
export function prefetchFrameLaunchData(applicationId, NOOP_FRAME_LAUNCH_TIMING, arg2) {
  closure_129_0 = applicationId;
  closure_129_1 = arg2;
  asyncGeneratorStep(async (arg0) => {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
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
          } else {
            closure_2 = tmp5;
            closure_1 = tmp2;
            closure_129_0 = closure_0;
            closure_129_1 = undefined;
            c3 = 1;
            c4 = 1;
            const obj4 = { value: loadEmbeddedAppCSPForLaunchDefault(closure_0, closure_1), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          closure_129_1 = value;
          closure_129_0.setStatus(closure_2_5[closure_129_1]);
          c4 = 3;
          return { value: "JSON", done: "+95" };
        }
      } catch (tmp17) {
        c4 = tmp;
        throw tmp17;
      }
    }
  });
  _require = asyncGeneratorStep(async (arg0) => {
    const status = arg0;
    c2 = 0;
    c1 = 0;
    return (async (arg0) => {
      if (c1 === 2) {
        c1 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          c1 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c1 = 3;
              throw value;
            } else if (arg0 === 2) {
              c1 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              if (hydrated.isHydrated(status)) {
                status.setStatus(status(7915).StepStatus.CACHED);
              }
              const useApplication = status(7735).useApplication;
              items = [status];
              c2 = 1;
              c1 = 1;
              const obj4 = { value: useApplication.fetchMany(items), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            c1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c1 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c1 = 3;
            return { value: "JSON", done: "+95" };
          }
        } catch (tmp10) {
          c1 = tmp;
          throw tmp10;
        }
      }
    })();
  });
  items = [
    NOOP_FRAME_LAUNCH_TIMING.span(require("FrameLaunchTimingTypes").LaunchStep.CSP, function () {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    }),
    NOOP_FRAME_LAUNCH_TIMING.span(require("FrameLaunchTimingTypes").LaunchStep.APPLICATION, function () {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    }),
  ];
  Promise.allSettled(items);
}
