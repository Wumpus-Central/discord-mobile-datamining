// discord_app/modules/frames/timing/frameLaunchSteps.tsx
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import FramesStore from "../FramesStore.tsx";

const require = globalThis.__r;

const require = fn;
const makeFrameId = fn(5501).makeFrameId;
let obj = {};
obj[fn(7903).EmbeddedAppCSPSource.SKIPPED] = fn(7912).StepStatus.SKIPPED;
obj[fn(7903).EmbeddedAppCSPSource.CACHED] = fn(7912).StepStatus.CACHED;
obj[fn(7903).EmbeddedAppCSPSource.IN_FLIGHT] = fn(7912).StepStatus.IN_FLIGHT;
obj[fn(7903).EmbeddedAppCSPSource.FETCHED] = fn(7912).StepStatus.OK;
obj[fn(7903).EmbeddedAppCSPSource.HOVER_PREFETCHED] = fn(7912).StepStatus.HOVER_PREFETCHED;
obj[fn(7903).EmbeddedAppCSPSource.HOVER_IN_FLIGHT] = fn(7912).StepStatus.HOVER_IN_FLIGHT;
const size = fn(2);
const result = size.fileFinishedImporting("modules/frames/timing/frameLaunchSteps.tsx");

export function loadLaunchCSP(span, arg1) {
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
          } else {
            closure_2 = tmp5;
            closure_129_0 = closure_0;
            closure_129_1 = undefined;
            c3 = 1;
            c4 = 1;
            const obj4 = { value: tmp2(7903)(closure_0), done: false };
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
          closure_129_0.setStatus(closure_2_7[closure_129_1]);
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp16) {
        c4 = tmp;
        throw tmp16;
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
export function prefetchFrameLaunch(CONJURE_PREVIEW_PREFETCH, applicationId, conjurePreviewSurface) {
  _require = applicationId;
  closure_1 = conjurePreviewSurface;
  const tmp = makeFrameId(applicationId, conjurePreviewSurface);
  if (null != FramesStore.getFrame(tmp)) {
    let NOOP_FRAME_LAUNCH_TIMING = require("noopFrameLaunchTiming").NOOP_FRAME_LAUNCH_TIMING;
    let tmp11 = _require;
    let tmp13 = _require;
  } else {
    obj = require("FrameLaunchTimingManager");
    tmp11 = _require;
    tmp13 = _require;
    NOOP_FRAME_LAUNCH_TIMING = obj.startLaunchTiming(
      CONJURE_PREVIEW_PREFETCH,
      tmp,
      applicationId,
      conjurePreviewSurface,
    );
  }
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
          } else {
            closure_2 = tmp5;
            closure_129_0 = closure_0;
            const tmp21 = tmp2(5508)(tmp2);
            c3 = 1;
            c4 = 1;
            const obj4 = { value: closure_0(7915).prefetchProxyTicket(closure_0, tmp21, tmp2.type), done: false };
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
            closure_129_0.setStatus(closure_0(7912).StepStatus.PREFETCHED);
          }
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp12) {
        c4 = tmp;
        throw tmp12;
      }
    }
  });
  closure_129_0 = applicationId;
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
          } else {
            closure_2 = tmp5;
            closure_129_0 = closure_0;
            closure_129_1 = undefined;
            c3 = 1;
            c4 = 1;
            const obj4 = { value: tmp2(7903)(closure_0), done: false };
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
          closure_129_0.setStatus(closure_2_7[closure_129_1]);
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp16) {
        c4 = tmp;
        throw tmp16;
      }
    }
  });
  const spanResult = NOOP_FRAME_LAUNCH_TIMING.span(tmp13(7912).LaunchStep.PROXY_TICKET, function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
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
          return { value: "IconComponent", done: "IconComponent" };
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
                status.setStatus(status(7912).StepStatus.CACHED);
              }
              const useApplication = status(7738).useApplication;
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
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp10) {
          c1 = tmp;
          throw tmp10;
        }
      }
    })();
  });
  items = [
    spanResult,
    NOOP_FRAME_LAUNCH_TIMING.span(tmp11(7912).LaunchStep.CSP, function () {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    }),
    NOOP_FRAME_LAUNCH_TIMING.span(tmp13(7912).LaunchStep.APPLICATION, function () {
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
  const spanResult1 = NOOP_FRAME_LAUNCH_TIMING.span(tmp11(7912).LaunchStep.CSP, function () {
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
