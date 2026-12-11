// === Module 8071: AgeVerificationMethodsV2ActionCreators ===

// Module 8071 (AgeVerificationMethodsV2ActionCreators)
import HTTPUtils from "HTTPUtils" /* 1287 */;
import SafetyHubUtils from "SafetyHubUtils" /* 8039 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
function mapMethodsV2Response(methods) {
  let obj = { methods: null, footerMessage: null, outageBannerMessage: null };
  methods = methods.methods;
  obj.methods = methods.map((method) => {
    let obj = { method: method.method, vendor: method.vendor, title: method.title, description: method.description, providedBy: null, icon: null, externalWindow: null };
    let provided_by = method.provided_by;
    if (provided_by == null) {
      provided_by = null;
    }
    obj.providedBy = provided_by;
    let icon = method.icon;
    if (icon == null) {
      icon = null;
    }
    let tmp3 = null;
    if (null != icon) {
      const obj2 = { paths: null };
      const paths = icon.paths;
      obj2.paths = paths.map((d) => {
        const obj = { d: d.d, fillRule: null };
        let str;
        if ("evenodd" === d.fill_rule) {
          str = "evenodd";
        }
        obj.fillRule = str;
        return obj;
      });
      tmp3 = obj2;
    }
    obj.icon = tmp3;
    let external_window = method.external_window;
    if (external_window == null) {
      external_window = null;
    }
    obj.externalWindow = external_window;
    return obj;
  });
  let footer_message = methods.footer_message;
  if (footer_message == null) {
    footer_message = null;
  }
  obj.footerMessage = footer_message;
  let prop = methods.outage_banner_message;
  if (prop == null) {
    prop = null;
  }
  obj.outageBannerMessage = prop;
  return obj;
}
let closure_7 = async function _requestAgeVerificationMethodsV() {
  _require = mapMethodsV2Response;
  const HTTP = HTTPUtils.HTTP;
  await HTTP.get({ url: Endpoints.AGE_VERIFICATION_METHODS_V2, rejectWithError: true });
  return _require(value.body);
};
let closure_8 = async function _requestAgeVerificationMethodsV2SuspendedUser() {
  _require = mapMethodsV2Response;
  suspendedUserToken = suspendedUserToken.getSuspendedUserToken();
  const HTTP = HTTPUtils.HTTP;
  const request = { url: Endpoints.AGE_VERIFICATION_SUSPENDED_METHODS_V2, body: { token: suspendedUserToken }, rejectWithError: true };
  await HTTP.post(request);
  return _require(value.body);
};
let closure_9 = async function _getAgeVerificationMethodsV() {
  if (c3 === 2) {
    c3 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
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
      c3 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_1 = tmp5;
          closure_0 = tmp2;
          closure_128_0 = undefined;
          if (obj10.isCurrentUserSuspended()) {
            c2 = 2;
            c3 = 1;
            const obj5 = {
              value: (function requestAgeVerificationMethodsV2SuspendedUser() {
                          const self = this;
                          const apply = closure_1_8.apply;
                          if (typeof apply === "unknown") {
                            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                          } else {
                            applyArgumentsResult = apply(self, arguments);
                          }
                          return applyArgumentsResult;
                        })(),
              done: false
            };
            return obj5;
          } else {
            c2 = 1;
            c3 = 1;
            const obj6 = {
              value: (function requestAgeVerificationMethodsV2() {
                          const self = this;
                          const apply = closure_1_7.apply;
                          if (typeof apply === "unknown") {
                            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                          } else {
                            applyArgumentsResult = apply(self, arguments);
                          }
                          return applyArgumentsResult;
                        })(),
              done: false
            };
            return obj6;
          }
          obj10 = SafetyHubUtils;
        }
      } else {
        if (1 === tmp5) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj7 = { value, done: true };
            return obj7;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj = { value, done: true };
          return obj;
        }
        closure_128_0 = value;
        const obj8 = { type: "AGE_VERIFICATION_METHODS_V2_LOAD_SUCCESS", methods: closure_128_0.methods, footerMessage: closure_128_0.footerMessage, outageBannerMessage: closure_128_0.outageBannerMessage };
        closure_129_1(closure_129_2[5]).dispatch(obj8);
        c3 = 3;
        const obj9 = { value: closure_128_0, done: true };
        return obj9;
      }
    } catch (tmp14) {
      c3 = tmp;
      throw tmp14;
    }
  }
};
const Endpoints = fn(1071).Endpoints;
const size = fn(2);
const result = size.fileFinishedImporting("modules/age_assurance/AgeVerificationMethodsV2ActionCreators.tsx");

export function getAgeVerificationMethodsV2() {
  const self = this;
  const apply = closure_9.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}