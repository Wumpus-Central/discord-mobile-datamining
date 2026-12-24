// discord_app/modules/experiments/apex/ApexActionCreators.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import HTTPUtils from "../../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import experiment from "../../../../discord_common/js/packages/protos/discord_protos/discord_experimentation/v1/experiment.tsx";
import _objectWithoutProperties from "../../../../_runtime/metro/00109__objectWithoutProperties.js";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import ApexExperimentStore from "ApexExperimentStore.tsx";

require = fn;
let closure_9 = async function _fetchApexExperimentsMetadata() {
  c5 = 0;
  c6 = 0;
  c4 = 0;
  return (async (arg0) => {
    closure_2 = tmp3;
    const HTTP = HTTPUtils.HTTP;
    const request = { url: constants.APEX_EXPERIMENTS_METADATA, query: { surface }, rejectWithError: true };
    await HTTP.get(request);
    if (1 === tmp7) {
      c4 = 0;
      closure_130_1(closure_130_2[6]).dispatch({ type: "APEX_EXPERIMENTS_METADATA_FETCH_FAILURE" });
      c6 = 3;
      closure_130_1(closure_130_2[6]);
    } else if (arg0 === 1) {
      c6 = 3;
      throw value;
    } else if (arg0 !== 2) {
      const experiments = value.body.experiments;
      closure_129_0 = experiments.map((id) => {
        const obj = {
          id: id.id,
          name: id.name,
          title: id.title,
          revision: id.revision,
          unitType: id.unit_type,
          variants: null,
        };
        const variants = id.variants;
        obj.variants = variants.map((id) => ({ id: id.id, label: id.label, type: id.type }));
        return obj;
      });
      closure_130_1(closure_130_2[6]).dispatch({
        type: "APEX_EXPERIMENTS_METADATA_FETCH_SUCCESS",
        experiments: closure_129_0,
      });
      c4 = 0;
      closure_130_1(closure_130_2[6]);
    }
    return value;
  })();
};
let closure_10 = async function _fetchUserExperimentAssignments(arg0) {
  if (c1 === 2) {
    c1 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "JSON", done: null };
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
          const obj4 = { value, done: true };
          return obj4;
        } else {
          let isFetchingResult = fetching.isFetching(closure_0);
          if (!isFetchingResult) {
            isFetchingResult = fetching.hasLoaded(closure_0);
          }
          if (!isFetchingResult) {
            c2 = 1;
            c1 = 1;
            const obj5 = { value: fetchAppExperimentAssignments(closure_0), done: false };
            return obj5;
          }
        }
      } else if (arg0 === 1) {
        c1 = 3;
        throw value;
      } else if (arg0 === 2) {
        c1 = 3;
        const obj = { value, done: true };
        return obj;
      }
      c1 = 3;
      return { value: "JSON", done: null };
    } catch (tmp8) {
      c1 = tmp;
      throw tmp8;
    }
  }
};
let closure_11 = async function _fetchInstallationExperiments(arg0) {
  if (c5 === 2) {
    c5 = 3;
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
      c5 = 2;
      if (0 === c4) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_3 = tmp5;
          closure_2 = tmp2;
          closure_130_1 = undefined;
          closure_130_0 = closure_0;
          let obj4 = closure_1;
          if (closure_1 === undefined) {
            obj4 = {};
          }
          let flag = obj4.refresh;
          if (flag === undefined) {
            flag = false;
          }
          closure_130_1 = flag;
          c4 = 1;
          c5 = 1;
          return { value: "formatToPlainString", done: null };
        }
      } else {
        if (1 === tmp5) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            let hasLoadedResult = null != closure_130_0;
            if (hasLoadedResult) {
              hasLoadedResult = closure_131_7.hasLoaded(closure_130_0);
            }
            if (!hasLoadedResult) {
              let tmp12 = closure_130_1;
              if (!closure_130_1) {
                const isFetchingResult = closure_131_7.isFetching(closure_131_0(closure_131_2[7]).INSTALLATION_UNIT_ID);
                let tmp18 = !isFetchingResult;
                if (!isFetchingResult) {
                  tmp18 = !closure_131_7.hasLoaded(closure_131_0(closure_131_2[7]).INSTALLATION_UNIT_ID);
                }
                tmp12 = tmp18;
              }
              if (tmp12) {
                c4 = 2;
                c5 = 1;
                const obj6 = {
                  value: closure_131_12(closure_131_0(closure_131_2[7]).INSTALLATION_UNIT_ID),
                  done: false,
                };
                return obj6;
              }
            }
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c5 = 3;
        return { value: "JSON", done: null };
      }
    } catch (tmp28) {
      c5 = tmp;
      throw tmp28;
    }
  }
};
function fetchAppExperimentAssignments() {
  const self = this;
  const apply = closure_13.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_13 = async function _fetchAppExperimentAssignments() {
  c5 = 0;
  c6 = 0;
  c4 = 0;
  return (async (arg0) => {
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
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
            let obj3 = { value, done: true };
            return obj3;
          } else {
            dependencyMap = tmp3;
            let request = tmp7;
            closure_129_0 = unitId;
            closure_129_1 = undefined;
            closure_129_2 = undefined;
            closure_129_3 = undefined;
            let body2;
            let installation;
            closure_129_6 = undefined;
            const fetchRequest = ApexExperimentStore.createFetchRequest();
            closure_129_1 = fetchRequest;
            let obj5 = { type: "APEX_EXPERIMENTS_FETCH_START", unitId, request: fetchRequest };
            DispatcherDefault.dispatch(obj5);
            c4 = 1;
            installationForTracking = installationForTracking.getInstallationForTracking();
            closure_129_2 = installationForTracking;
            const HTTP = HTTPUtils.HTTP;
            let get = HTTP.get;
            request = { url: constants.APEX_EXPERIMENTS, query: null };
            let obj6 = { surface: experiment.Experiment_Surface.APP };
            request.query = obj6;
            if (null != installationForTracking) {
              const obj7 = { headers: null };
              const obj8 = { "X-Installation-ID": installationForTracking };
              obj7.headers = obj8;
              let obj9 = obj7;
            } else {
              obj9 = {};
            }
            let merged = Object.assign(obj9);
            request.rejectWithError = false;
            get = get(request);
            c5 = 2;
            c6 = 1;
          }
        } else {
          if (1 === tmp7) {
            c4 = 0;
            const obj10 = { type: "APEX_EXPERIMENTS_FETCH_FAILURE", unitId: closure_129_0, request: closure_129_1 };
            closure_130_1(closure_130_2[6]).dispatch(obj10);
            c6 = 3;
            let obj4 = closure_130_1(closure_130_2[6]);
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_129_3 = value;
            let body;
            if (closure_129_3 != null) {
              body = closure_129_3.body;
            }
            if (null != body) {
              if (closure_130_7.isCurrentFetch(closure_129_0, closure_129_1)) {
                body2 = closure_129_3.body;
                installation = body2.installation;
                closure_129_6 = closure_130_4(body2, closure_130_3);
                const Emitter = closure_130_1(closure_130_2[9]).Emitter;
                Emitter.batched(() => {
                  let tmp = typeof installation === "string";
                  if (typeof installation === "string") {
                    tmp = installation.length > 0;
                  }
                  if (!tmp) {
                    const obj2 = { type: "APEX_EXPERIMENTS_FETCH_SUCCESS", unitId, request, experiments };
                    request(572).dispatch(obj2);
                    const obj5 = request(572);
                  } else {
                    let obj3 = { type: "INSTALLATION_ID", installation };
                    if (null != dependencyMap) {
                      const obj4 = { previousInstallation: tmp5 };
                      let obj6 = obj4;
                    } else {
                      obj6 = {};
                    }
                    const merged = Object.assign(obj6);
                    obj3 = request(572).dispatch(obj3);
                    const obj = request(572);
                  }
                });
              } else {
                c4 = 0;
                c6 = 3;
                return { value: "JSON", done: null };
              }
            } else {
              const obj12 = { type: "APEX_EXPERIMENTS_FETCH_FAILURE", unitId: closure_129_0, request: closure_129_1 };
              closure_130_1(closure_130_2[6]).dispatch(obj12);
              let obj = closure_130_1(closure_130_2[6]);
            }
            c4 = 0;
          }
          c4 = 0;
          c6 = 3;
          const obj13 = { value, done: true };
          return obj13;
        }
      } catch (tmp42) {
        closure_3 = tmp42;
        if (tmp4 === c4) {
          c6 = tmp2;
          throw tmp42;
        } else {
          c5 = tmp;
        }
      }
    }
  })();
};
let closure_3 = ["installation"];
const Endpoints = fn(1071).Endpoints;
const size = fn(2);
const result = size.fileFinishedImporting("modules/experiments/apex/ApexActionCreators.tsx");

export function fetchApexExperimentsMetadata() {
  const self = this;
  const apply = closure_9.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function fetchUserExperimentAssignments() {
  const self = this;
  const apply = closure_10.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function fetchInstallationExperiments() {
  const self = this;
  const apply = closure_11.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
