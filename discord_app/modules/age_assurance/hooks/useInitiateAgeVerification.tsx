// discord_app/modules/age_assurance/hooks/useInitiateAgeVerification.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import SafetyToastsActionCreatorsDefault from "../../safety_common/SafetyToastsActionCreators.native.tsx";
import AgeVerificationURLActionCreators from "../AgeVerificationURLActionCreators.tsx";
import AgeVerificationRateLimit from "../AgeVerificationRateLimit.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
function showRateLimitedToast() {
  const obj = SafetyToastsActionCreatorsDefault;
  obj.showFailedToast(SafetyToastType.AGE_VERIFICATION_ERROR, AgeVerificationRateLimit.getRateLimitToastMessage());
}
function useAgeVerificationRunner(onComplete) {
  onComplete = onComplete.onComplete;
  _require = onComplete;
  let entryPoint = onComplete.entryPoint;
  let flag = onComplete.shouldShowExpressiveModal;
  if (flag === undefined) {
    flag = false;
  }
  const onMethodUnavailable = onComplete.onMethodUnavailable;
  _slicedToArray = undefined;
  let current;
  let callback;
  const tmp = _slicedToArray(current.useState(false), 2);
  _slicedToArray = tmp[1];
  const isAgeVerificationRateLimited = require("AgeVerificationRateLimit").useIsAgeVerificationRateLimited();
  let obj2 = require("AgeVerificationRateLimit");
  items = [callback];
  const stateFromStores = require("initialize").useStateFromStores(items, () => callback.getCurrentUser());
  let prop;
  if (stateFromStores != null) {
    prop = stateFromStores.ageVerificationStatus;
  }
  current = current.useRef(prop).current;
  const items1 = [current];
  callback = obj.useCallback(() => {
    DispatcherDefault.dispatch({ type: "CLOSE_AGE_VERIFICATION_MODAL", status: current });
  }, items1);
  _require = onMethodUnavailable((onComplete, entryPoint) => {
    c6 = 0;
    c7 = 0;
    c5 = 0;
    return (function* (arg0, value) {
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp8 === 3) {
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
          c7 = 2;
          if (0 === v3) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              const obj10 = { value, done: true };
              return obj10;
            } else {
              shouldShowExpressiveModal = tmp6;
              closure_130_0 = entryPoint;
              closure_130_1 = undefined;
              let rateLimitRetryAfterSeconds;
              if (obj14.isAgeVerificationRateLimited()) {
                showRateLimitedToast();
                c7 = 3;
              } else {
                tmp88(true);
                c5 = 2;
                entryPoint(flag[9]).dispatch({ type: "INITIATE_AGE_VERIFICATION" });
                v3 = 3;
                c7 = 1;
                const obj11 = { value: onComplete(), done: false };
                return obj11;
              }
              obj14 = onComplete(flag[7]);
            }
          } else if (1 !== tmp9) {
            if (2 === tmp9) {
              c5 = 1;
              closure_130_3 = tmp88;
              v3();
              rateLimitRetryAfterSeconds = onComplete(flag[7]).getRateLimitRetryAfterSeconds(closure_130_3);
              if (null != rateLimitRetryAfterSeconds) {
                if (obj5.isAgeVerificationRateLimitUxEnabled("age_verification_rate_limit")) {
                  const result = onComplete(flag[7]).setAgeVerificationRateLimited(rateLimitRetryAfterSeconds);
                  showRateLimitedToast();
                  const obj8 = onComplete(flag[7]);
                }
                obj5 = onComplete(flag[11]);
              }
              if (null != tmp4) {
                let code;
                if (closure_130_3 != null) {
                  const body = closure_130_3.body;
                  if (body != null) {
                    code = body.code;
                  }
                }
                if (code === constants.AGE_VERIFICATION_METHOD_UNAVAILABLE) {
                  entryPoint(flag[6]).showFailedToast(constants2.AGE_VERIFICATION_METHOD_UNAVAILABLE);
                  tmp4();
                  const obj7 = entryPoint(flag[6]);
                }
              }
              const obj4 = onComplete(flag[7]);
              entryPoint(flag[6]).showFailedToast(constants2.AGE_VERIFICATION_ERROR);
              const obj6 = entryPoint(flag[6]);
            } else if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              tmp88(false);
              c7 = 3;
              const obj12 = { value, done: true };
              return obj12;
            } else {
              closure_130_1 = value;
              let method;
              if (closure_130_0 != null) {
                method = closure_130_0.method;
              }
              const obj = {
                method,
                externalWindow: null,
                webviewUrl: null,
                verificationRequestId: null,
                verificationVendorName: null,
                incodeParameters: null,
                onComplete: null,
                onClose: null,
                onCancel: null,
                entryPoint: null,
                shouldShowExpressiveModal: null,
              };
              let externalWindow;
              if (closure_130_0 != null) {
                externalWindow = closure_130_0.externalWindow;
              }
              obj.externalWindow = externalWindow;
              obj.webviewUrl = closure_130_1.verification_webview_url;
              obj.verificationRequestId = closure_130_1.verification_request_id;
              obj.verificationVendorName = closure_130_1.verification_vendor_name;
              obj.incodeParameters = closure_130_1.incode_parameters;
              obj.onComplete = onComplete;
              obj.onClose = v3;
              obj.onCancel = v3;
              obj.entryPoint = entryPoint;
              obj.shouldShowExpressiveModal = shouldShowExpressiveModal;
              if (false === obj13.showAgeVerification(obj)) {
                entryPoint(flag[6]).showFailedToast(constants2.AGE_VERIFICATION_ERROR);
                v3();
                const obj2 = entryPoint(flag[6]);
              }
              c5 = 1;
              obj13 = entryPoint(flag[10]);
            }
            c5 = 0;
            tmp88(false);
          }
          c5 = 0;
          tmp88(false);
          throw tmp88;
        } catch (tmp88) {
          if (tmp5 === c5) {
            c7 = tmp3;
            throw tmp88;
          } else if (tmp2 === tmp90) {
            v3 = tmp2;
          } else {
            v3 = tmp;
          }
        }
      }
    })();
  });
  const items2 = [onComplete, callback, flag, entryPoint, onMethodUnavailable];
  let obj3 = require("initialize");
  return {
    loading: tmp[0],
    rateLimited: isAgeVerificationRateLimited,
    startVerification: current.useCallback(function () {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    }, items2),
  };
}
const AbortCodes = fn(1071).AbortCodes;
const SafetyToastType = fn(8005).SafetyToastType;
const size = fn(2);
let result = size.fileFinishedImporting("modules/age_assurance/hooks/useInitiateAgeVerification.tsx");

export function useInitiateAgeVerification(shouldShowExpressiveModal) {
  let flag = shouldShowExpressiveModal.shouldShowExpressiveModal;
  ({ onComplete, entryPoint } = shouldShowExpressiveModal);
  if (flag === undefined) {
    flag = false;
  }
  let classificationId = shouldShowExpressiveModal.classificationId;
  if (classificationId === undefined) {
    classificationId = null;
  }
  const tmp2 = useAgeVerificationRunner({ onComplete, entryPoint, shouldShowExpressiveModal: flag });
  let startVerification = tmp2.startVerification;
  const obj = { loading: tmp2.loading, rateLimited: tmp2.rateLimited, initiateAgeVerification: null };
  items = [startVerification, classificationId];
  obj.initiateAgeVerification = noop.useCallback((method, vendor) => {
    startVerification = vendor;
    return startVerification(() => {
      const obj2 = { method, classificationId, vendor };
      return AgeVerificationURLActionCreators.requestAgeVerification(obj2);
    });
  }, items);
  return obj;
}
export function useInitiateAgeVerificationV2(onComplete) {
  const tmp = useAgeVerificationRunner({
    onComplete: onComplete.onComplete,
    entryPoint: onComplete.entryPoint,
    shouldShowExpressiveModal: true,
    onMethodUnavailable: onComplete.onMethodUnavailable,
  });
  const startVerification = tmp.startVerification;
  const obj2 = { loading: tmp.loading, rateLimited: tmp.rateLimited, initiateAgeVerificationV2: null };
  items = [startVerification];
  obj2.initiateAgeVerificationV2 = noop.useCallback((arg0) => {
    closure_0 = arg0;
    return startVerification(
      () => startVerification(dependencyMap[12]).requestAgeVerificationV2(closure_0.method, closure_0.vendor),
      arg0,
    );
  }, items);
  return obj2;
}
