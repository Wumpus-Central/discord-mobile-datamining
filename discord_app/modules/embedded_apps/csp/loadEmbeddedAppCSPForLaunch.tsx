// === Module 7903: loadEmbeddedAppCSPForLaunch ===

// Module 7903 (loadEmbeddedAppCSPForLaunch)
import getURLForApplication from "getURLForApplication" /* 5504 */;
import EmbeddedAppFramePolicyExperiment from "EmbeddedAppFramePolicyExperiment" /* 7905 */;
import EmbeddedAppCSPActionCreators from "EmbeddedAppCSPActionCreators" /* 7906 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;
import EmbeddedAppCSPStore from "EmbeddedAppCSPStore" /* 7904 */;

const getURLForApplicationDefault = getURLForApplication;

require = fn;
let closure_9 = async function _readForHover(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp7 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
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
          closure_2 = tmp4;
          closure_1 = tmp8;
          closure_129_0 = closure_0;
          set.add(closure_0);
          c4 = 2;
          c5 = 3;
          c6 = 1;
          const obj5 = { value: EmbeddedAppCSPActionCreators.fetchEmbeddedAppCSP(closure_0), done: false };
          return obj5;
        }
      } else if (1 === tmp8) {
        c4 = 0;
        closure_130_7.delete(closure_129_0);
        throw closure_3;
      } else {
        if (2 === tmp8) {
          c4 = 1;
          closure_130_6.delete(closure_129_0);
          c4 = 0;
          closure_130_7.delete(closure_129_0);
          c6 = 3;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 !== 2) {
          c4 = 1;
        }
        c4 = 0;
        closure_130_7.delete(closure_129_0);
        c6 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp36) {
      closure_3 = tmp36;
      if (tmp5 === c4) {
        c6 = tmp3;
        throw tmp36;
      } else if (tmp2 === tmp38) {
        c5 = tmp2;
      } else {
        c5 = tmp;
      }
    }
  }
};
let closure_10 = async function _loadEmbeddedAppCSPForLaunch(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp7 === 3) {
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
          closure_2 = tmp3;
          closure_1 = tmp5;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          closure_129_2 = undefined;
          closure_129_3 = undefined;
          closure_129_4 = undefined;
          if (obj11.getIsEmbeddedAppFramePolicyEnabled("loadEmbeddedAppCSPForLaunch")) {
            const tmp33 = getLaunchRouterOrigin(closure_0);
            closure_129_0 = tmp33;
            if (null == tmp33) {
              c6 = 3;
              const obj5 = { value: constants.SKIPPED, done: true };
              return obj5;
            } else {
              const deleteResult = set.delete(tmp33);
              closure_129_1 = deleteResult;
              if (null != policy.getPolicy(tmp33)) {
                if (deleteResult) {
                  const HOVER_PREFETCHED = constants.HOVER_PREFETCHED;
                } else {
                  const CACHED = constants.CACHED;
                }
                c6 = 3;
              } else {
                closure_129_2 = EmbeddedAppCSPActionCreators.isEmbeddedAppCSPReadInFlight(tmp33);
                closure_129_3 = set2.has(tmp33);
                c4 = 1;
                c5 = 2;
                c6 = 1;
                const obj7 = { value: readPolicyForLaunch(tmp33), done: false };
                return obj7;
              }
            }
          } else {
            c6 = 3;
            const obj8 = { value: constants.SKIPPED, done: true };
            return obj8;
          }
          obj11 = EmbeddedAppFramePolicyExperiment;
        }
      } else if (1 === tmp8) {
        c4 = 0;
        closure_129_5 = closure_3;
        if (closure_129_3) {
          closure_129_4 = closure_130_0(closure_130_2[3]).isEmbeddedAppCSPReadInFlight(closure_129_0);
          c5 = 3;
          c6 = 1;
          const obj9 = { value: closure_130_11(closure_129_0), done: false };
          return obj9;
        } else {
          throw tmp22;
        }
      } else if (2 === tmp8) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c6 = 3;
          const obj10 = { value, done: true };
          return obj10;
        } else {
          c4 = 0;
          if (!closure_129_2) {
            const FETCHED2 = closure_130_5.FETCHED;
            c6 = 3;
          }
          if (closure_129_1) {
            let IN_FLIGHT2 = closure_130_5.HOVER_IN_FLIGHT;
          } else {
            IN_FLIGHT2 = closure_130_5.IN_FLIGHT;
          }
        }
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        if (closure_129_4) {
          const IN_FLIGHT = closure_130_5.IN_FLIGHT;
        } else {
          const FETCHED = closure_130_5.FETCHED;
        }
        c6 = 3;
      }
    } catch (tmp40) {
      closure_3 = tmp40;
      if (tmp4 === c4) {
        c6 = tmp2;
        throw tmp40;
      } else {
        c5 = tmp;
      }
    }
  }
};
function readPolicyForLaunch() {
  const self = this;
  const apply = closure_12.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_12 = async function _readPolicyForLaunch(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c4 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_1 = tmp3;
          c3 = 1;
          c2 = 2;
          c4 = 1;
          const obj5 = { value: EmbeddedAppCSPActionCreators.fetchEmbeddedAppCSP(closure_0), done: false };
          return obj5;
        }
      } else if (1 === tmp7) {
        c3 = 0;
        const tmp112 = new closure_129_1(closure_129_2[4])(closure_129_1(closure_129_2[4]).Reasons.CSP_UNAVAILABLE);
        throw tmp112;
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 0;
        c4 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        c3 = 0;
        c4 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp20) {
      if (tmp4 === c3) {
        c4 = tmp2;
        throw tmp20;
      } else {
        c2 = tmp;
      }
    }
  }
};
function getLaunchRouterOrigin(arg0) {
  const tmp2 = getURLForApplicationDefault(arg0);
  let applicationRouterOrigin = null;
  if (null != tmp2) {
    applicationRouterOrigin = getURLForApplication.getApplicationRouterOrigin(tmp2);
  }
  return applicationRouterOrigin;
}
const EmbeddedAppCSPSource = { SKIPPED: "skipped", CACHED: "cached", IN_FLIGHT: "in_flight", FETCHED: "fetched", HOVER_PREFETCHED: "hover_prefetched", HOVER_IN_FLIGHT: "hover_in_flight" };
const set = new Set();
const set1 = new Set();
const set2 = new Set();
const size = fn(2);
let result = size.fileFinishedImporting("modules/embedded_apps/csp/loadEmbeddedAppCSPForLaunch.tsx");

export default function loadEmbeddedAppCSPForLaunch() {
  const self = this;
  const apply = closure_10.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
};
export { EmbeddedAppCSPSource };
export function prefetchEmbeddedAppCSPOnHover(applicationId) {
  const tmp2 = getURLForApplicationDefault(applicationId);
  let applicationRouterOrigin = null;
  if (null != tmp2) {
    applicationRouterOrigin = getURLForApplication.getApplicationRouterOrigin(tmp2);
  }
  let hasItem = null == applicationRouterOrigin;
  if (!hasItem) {
    hasItem = set2.has(applicationRouterOrigin);
  }
  if (!hasItem) {
    if (obj2.getIsEmbeddedAppFramePolicyEnabled("prefetchEmbeddedAppCSPOnHover", { autoTrackExposure: false })) {
      let result = null != EmbeddedAppCSPStore.getPolicy(applicationRouterOrigin);
      if (!result) {
        result = EmbeddedAppCSPActionCreators.isEmbeddedAppCSPReadInFlight(applicationRouterOrigin);
        const tmp7Result = EmbeddedAppCSPActionCreators;
      }
      if (!result) {
        set2.add(applicationRouterOrigin);
        set.add(applicationRouterOrigin);
        (function readForHover() {
          const self = this;
          const apply = closure_1_9.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        })(applicationRouterOrigin);
      }
    }
    obj2 = EmbeddedAppFramePolicyExperiment;
  }
}
export function getLaunchCSPURL(arg0) {
  const tmp2 = getURLForApplicationDefault(arg0);
  let applicationRouterOrigin = null;
  if (null != tmp2) {
    applicationRouterOrigin = getURLForApplication.getApplicationRouterOrigin(tmp2);
  }
  let embeddedAppCSPURL = null;
  if (null != applicationRouterOrigin) {
    embeddedAppCSPURL = EmbeddedAppCSPActionCreators.getEmbeddedAppCSPURL(applicationRouterOrigin);
  }
  return embeddedAppCSPURL;
}