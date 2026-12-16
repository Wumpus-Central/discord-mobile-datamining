// discord_app/modules/activities/utils/CustomActivityLinkUtils.tsx
import utils_FunctionUtils from "../../../../discord_common/js/shared/utils/FunctionUtils.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import CustomActivityLinksStore from "../stores/CustomActivityLinksStore.tsx";
import Dispatcher from "../../../Dispatcher.tsx";

require = fn;
function fetchCustomActivityLink() {
  const self = this;
  const apply = closure_7.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_7 = async function _fetchCustomActivityLink(arg0, arg1, arg2) {
  closure_0 = arg0;
  closure_1 = arg1;
  let signal = arg2;
  c4 = 0;
  c3 = 0;
  return (async (arg0, value, arg2) => {
    if (c3 === 2) {
      c3 = 3;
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
        c3 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            if (null != closure_0) {
              if (null != closure_1) {
                const result = require("utils/CustomActivityLinkUtils").decodeCustomActivityLink(closure_1);
                if (null == result) {
                  c3 = 3;
                  return { value: null, done: true };
                } else {
                  if (null != signal) {
                    const obj4 = { signal: signal.signal, failImmediatelyWhenRateLimited: true };
                    let obj5 = obj4;
                  } else {
                    obj5 = {};
                  }
                  const type = result.type;
                  if (require("utils/CustomActivityLinkUtils").CustomLinkType.MANAGED === type) {
                    const HTTP2 = require("HTTPUtils").HTTP;
                    const obj6 = { url: Endpoints.APPLICATION_MANAGED_ACTIVITY_LINK(closure_0, result.decodedLinkId) };
                    const merged = Object.assign(obj5);
                    obj6.rejectWithError = false;
                    c4 = 1;
                    c3 = 1;
                    const obj7 = { value: HTTP2.get(obj6), done: false };
                    return obj7;
                  } else if (require("utils/CustomActivityLinkUtils").CustomLinkType.QUICK === type) {
                    const HTTP = require("HTTPUtils").HTTP;
                    const obj8 = { url: Endpoints.APPLICATION_QUICK_ACTIVITY_LINK(closure_0, result.decodedLinkId) };
                    const merged1 = Object.assign(obj5);
                    obj8.rejectWithError = false;
                    c4 = 2;
                    c3 = 1;
                    const obj9 = { value: HTTP.get(obj8), done: false };
                    return obj9;
                  } else {
                    const type2 = result.type;
                    c3 = 3;
                    return { value: null, done: true };
                  }
                }
                const obj13 = require("utils/CustomActivityLinkUtils");
              }
            }
            c3 = 3;
            return { value: null, done: true };
          }
        } else if (1 === tmp4) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj10 = { value, done: true };
            return obj10;
          } else {
            c3 = 3;
            const obj11 = { value: value.body, done: true };
            return obj11;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj12 = { value, done: true };
          return obj12;
        } else {
          c3 = 3;
          const obj = { value: value.body, done: true };
          return obj;
        }
      } catch (tmp13) {
        c3 = tmp;
        throw tmp13;
      }
    }
  })();
};
let closure_8 = async function _getCustomActivityLinkParams(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp5 === 3) {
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
      c7 = 2;
      if (0 === c5) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_4 = tmp14;
          closure_132_0 = undefined;
          c3 = closure_2;
          if (closure_2 == null) {
            c3 = undefined;
          }
          if (null == closure_1) {
            const obj4 = { customId: tmp11 };
            c7 = 3;
            const obj5 = { value: obj4, done: true };
            return obj5;
          } else if (null != tmp11) {
            const obj6 = { customId: tmp11 };
            c7 = 3;
            const obj7 = { value: obj6, done: true };
            return obj7;
          } else {
            c6 = 1;
            c5 = 2;
            c7 = 1;
            const obj8 = { value: fetchCustomActivityLink(closure_0, closure_1), done: false };
            return obj8;
          }
        }
      } else if (1 === tmp6) {
        c6 = 0;
        c7 = 3;
        const obj9 = { value: { customId: "fileBytes" }, done: true };
        return obj9;
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 0;
        c7 = 3;
        const obj10 = { value, done: true };
        return obj10;
      } else {
        closure_132_0 = value;
        if (null != closure_132_0) {
          { customId: null }[0] = closure_132_0.custom_id;
        }
        c6 = 0;
        c7 = 3;
      }
    } catch (tmp13) {
      if (tmp3 === c6) {
        c7 = tmp2;
        throw tmp13;
      } else {
        c5 = tmp;
      }
      tmp14 = c6;
    }
  }
};
function loadCustomActivityLink(id, linkId) {
  _require = id;
  closure_1 = linkId;
  if (null != id) {
    if (null != linkId) {
      const result = require("utils/CustomActivityLinkUtils").decodeCustomActivityLink(linkId);
      if (null != result) {
        if (regex.test(result.decodedLinkId)) {
          const _HermesInternal = HermesInternal;
          const combined = "" + id + ":" + result.type + ":" + result.decodedLinkId;
          value = map.get(combined);
          if (null != value) {
            return value;
          } else if (map.size >= 100) {
            let _Error = Error;
            let error = new Error("Automatic activity link lookup limit reached");
            return Promise.reject(error);
          } else {
            dependencyMap = closure_11;
            const signal = abortController.signal;
            const result1 = require("codedLinkQueue").queueMessageLinkFetch(signal(function*() {
              if (c3 === 2) {
                c3 = 3;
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
                  c3 = 2;
                  if (0 === dependencyMap) {
                    if (arg0 === 1) {
                      c3 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c3 = 3;
                      const obj3 = { value, done: true };
                      return obj3;
                    } else {
                      closure_0 = tmp5;
                      closure_128_0 = undefined;
                      const obj4 = { signal };
                      dependencyMap = 1;
                      c3 = 1;
                      const obj5 = { value: fetchCustomActivityLink(closure_0, tmp2, obj4), done: false };
                      return obj5;
                    }
                  } else if (arg0 === 1) {
                    c3 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c3 = 3;
                    const obj6 = { value, done: true };
                    return obj6;
                  } else {
                    closure_128_0 = value;
                    if (closure_129_2 === closure_1_11) {
                      if (null == closure_128_0) {
                        const _Error = Error;
                        const error = new Error("Activity link unavailable");
                        throw error;
                      } else {
                        const obj7 = { type: "CUSTOM_ACTIVITY_LINK_FETCH_SUCCESS", applicationId: closure_129_0, link: closure_128_0 };
                        tmp2(dependencyMap[5]).dispatch(obj7);
                        const obj = tmp2(dependencyMap[5]);
                      }
                    }
                    c3 = 3;
                    return { value: "IconComponent", done: "IconComponent" };
                  }
                } catch (tmp24) {
                  c3 = tmp;
                  throw tmp24;
                }
              }
            }), signal);
            const result2 = map.set(combined, result1);
            return result1;
          }
        }
      }
      const _Error2 = Error;
      const error1 = new Error("Invalid activity link");
      return Promise.reject(error1);
    }
  }
  const error2 = new Error("appId or linkId null");
  return Promise.reject(error2);
}
const Endpoints = fn(1071).Endpoints;
const re9 = /^\d{1,20}$/;
const map = new Map();
let closure_11 = 0;
let abortController = new AbortController();
const subscription = Dispatcher.subscribe("LOGOUT", () => {
  closure_11 = closure_11 + 1;
  abortController.abort();
  abortController = new AbortController();
  map.clear();
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/activities/utils/CustomActivityLinkUtils.tsx");

export { fetchCustomActivityLink };
export function getCustomActivityLinkParams() {
  const self = this;
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function getCustomActivityLinkSession() {
  return closure_11;
}
export { loadCustomActivityLink };
export function getOrFetchCustomActivityLink(id, linkId) {
  let one = CustomActivityLinksStore.getOne(id, linkId);
  if (null == one) {
    utils_FunctionUtils.ignoreErrors(loadCustomActivityLink(id, linkId));
    one = null;
  }
  return one;
}