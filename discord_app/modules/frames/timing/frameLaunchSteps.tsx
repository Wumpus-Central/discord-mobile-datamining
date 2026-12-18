// discord_app/modules/frames/timing/frameLaunchSteps.tsx
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import FramesStore from "../FramesStore.tsx";

const require = globalThis.__r;

const require = fn;
const makeFrameId = fn(5509).makeFrameId;
const size = fn(2);
let result = size.fileFinishedImporting("modules/frames/timing/frameLaunchSteps.tsx");

export function prefetchFrameLaunch(CONJURE_PREVIEW_PREFETCH, applicationId, conjurePreviewSurface) {
  _require = applicationId;
  closure_1 = conjurePreviewSurface;
  const tmp = makeFrameId(applicationId, conjurePreviewSurface);
  if (null != FramesStore.getFrame(tmp)) {
    let NOOP_FRAME_LAUNCH_TIMING = require("noopFrameLaunchTiming").NOOP_FRAME_LAUNCH_TIMING;
    let tmp3 = _require;
  } else {
    tmp3 = _require;
    let obj = require("FrameLaunchTimingManager");
    NOOP_FRAME_LAUNCH_TIMING = obj.startLaunchTiming(
      CONJURE_PREVIEW_PREFETCH,
      tmp,
      applicationId,
      conjurePreviewSurface,
    );
  }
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
        return { value: "JSON", done: null };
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
            const tmp21 = tmp2(5516)(tmp2);
            c3 = 1;
            c4 = 1;
            const obj4 = { value: closure_0(7934).prefetchProxyTicket(closure_0, tmp21, tmp2.type), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          if (value.alreadyPrefetched) {
            closure_129_0.setStatus(closure_0(7933).StepStatus.PREFETCHED);
          }
          c4 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp12) {
        c4 = tmp;
        throw tmp12;
      }
    }
  });
  const spanResult = NOOP_FRAME_LAUNCH_TIMING.span(tmp3(7933).LaunchStep.PROXY_TICKET, function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  });
  tmp3(5419).ignoreErrors(spanResult);
  const tmp3Result = tmp3(5419);
  const result = tmp3(7939).prefetchFrameLaunchData(applicationId, NOOP_FRAME_LAUNCH_TIMING, {
    autoTrackExposure: true,
  });
  const tmp3Result2 = tmp3(7939);
}
