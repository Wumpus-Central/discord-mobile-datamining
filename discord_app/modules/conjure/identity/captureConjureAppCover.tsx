// discord_app/modules/conjure/identity/captureConjureAppCover.tsx
import conjurePreviewConnection from "../preview/conjurePreviewConnection.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

require = fn;
let closure_5 = async function _captureConjureAppCover(arg0, arg1) {
  closure_0 = arg0;
  let skipClientCapture = arg1;
  c6 = 0;
  c7 = 0;
  return (async (arg0, value) => {
    if (c7 === 2) {
      c7 = 3;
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
            closure_4 = tmp5;
            closure_5 = tmp2;
            closure_133_0 = closure_0;
            closure_133_1 = skipClientCapture;
            closure_133_2 = undefined;
            closure_133_3 = undefined;
            closure_133_4 = undefined;
            let tmp19 = null;
            if (
              (function projectHasFrameSurface(arg0) {
                project = project.getProject(arg0);
                let prop;
                if (project != null) {
                  prop = project.preview_supported_surfaces;
                }
                if (prop == null) {
                  prop = [];
                }
                items = [...prop];
                let supported_surfaces;
                if (project != null) {
                  supported_surfaces = project.supported_surfaces;
                }
                if (supported_surfaces == null) {
                  supported_surfaces = [];
                }
                HermesBuiltin.arraySpread(supported_surfaces, tmp2);
                if (items.length > 0) {
                  let someResult = items.some((item) => set.has(item));
                } else {
                  const integrationStatus = project.getIntegrationStatus(arg0);
                  let has_activity;
                  if (integrationStatus != null) {
                    has_activity = integrationStatus.has_activity;
                  }
                  someResult = true === has_activity;
                }
                return someResult;
              })(closure_0)
            ) {
              skipClientCapture = undefined;
              if (skipClientCapture != null) {
                skipClientCapture = skipClientCapture.skipClientCapture;
              }
              tmp19 = null;
              if (true !== skipClientCapture) {
                c6 = 1;
                c7 = 1;
                const obj4 = { value: conjurePreviewConnection.requestConjureCoverCapture(closure_0), done: false };
                return obj4;
              }
            }
          }
        } else if (1 === tmp5) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else {
            tmp19 = value;
            if (arg0 === 2) {
              c7 = 3;
              const obj5 = { value, done: true };
              return obj5;
            }
          }
        } else if (2 === tmp5) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            closure_133_4 = value;
            if (404 === closure_133_4.status) {
              c7 = 3;
              return { value: null, done: true };
            } else if (closure_133_4.ok) {
              const tmp17 = closure_132_0(closure_132_1[5]);
              let project = tmp17;
              readFileAsBase64 = tmp17.readFileAsBase64;
              c6 = 3;
              c7 = 1;
              const obj8 = { value: closure_133_4.blob(), done: false };
              return obj8;
            } else {
              const _Error = Error;
              const _HermesInternal = HermesInternal;
              const error = new Error("cover screenshot failed (" + closure_133_4.status + ")");
              throw error;
            }
          }
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj9 = { value, done: true };
          return obj9;
        } else {
          c7 = 3;
          const obj = { value: readFileAsBase64(value), done: true };
          return obj;
        }
        closure_133_2 = tmp19;
        closure_133_3 = {};
        if (null != closure_133_2) {
          closure_133_3.id = closure_133_2;
        } else {
          let refresh;
          if (closure_133_1 != null) {
            refresh = closure_133_1.refresh;
          }
          if (true === refresh) {
            closure_133_3.refresh = "1";
          }
        }
        const _Object = Object;
        if (Object.keys(closure_133_3).length > 0) {
          const obj11 = { query: closure_133_3 };
          let obj12 = obj11;
        } else {
          obj12 = {};
        }
        const obj13 = {};
        const merged = Object.assign(obj12);
        const conjureWorker = closure_132_0(closure_132_1[4]).fetchConjureWorker(
          closure_133_0,
          "/agent/cover-screenshot",
          obj13,
        );
        c6 = 2;
        c7 = 1;
        const obj6 = closure_132_0(closure_132_1[4]);
      } catch (tmp46) {
        c7 = tmp;
        throw tmp46;
      }
    }
  })();
};
let items = [
  fn(5553).ConjureSupportedSurface.ACTIVITY,
  fn(5553).ConjureSupportedSurface.APP_CHANNEL,
  fn(5553).ConjureSupportedSurface.VOICE_CHANNEL,
];
const set = new Set(items);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/identity/captureConjureAppCover.tsx");

export default function captureConjureAppCover() {
  const self = this;
  const apply = closure_5.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
