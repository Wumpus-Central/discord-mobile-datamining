// discord_app/modules/billing/errors/ClientBillingError.tsx
import LoggerDefault from "../../debug/Logger.tsx";
import util from "../../../intl/index.native.tsx";
import HTTPUtils from "../../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import BillingUtils from "../../../utils/BillingUtils.tsx";
import BillingErrorDefault from "../../../errors/BillingError.tsx";
import SharedCaptchaUtils from "../../captcha/SharedCaptchaUtils.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";

require = fn;
const PaymentSourceTypes = fn(1082).PaymentSourceTypes;
const logger = new LoggerDefault("ClientBillingError");
let closure_6 = "staging" === window.GLOBAL_ENV.RELEASE_CHANNEL;
const metroImportDefault = {
  payment_method_confirmation: "PaymentMethodConfirmation",
  payment_confirmation: "PaymentConfirmation",
  submit_address_step: "SubmitAddressStep",
  payment_element_setup: "PaymentElementSetup",
  express_checkout_vault: "ExpressCheckoutAddPaymentMethod",
  express_checkout_load: "ExpressCheckoutLoad",
  payment_authentication: "PaymentAuthentication",
  braintree_tokenize: "BraintreeTokenize",
  gateway_sdk_init: "GatewaySdkInit",
  stripe_load: "StripeLoad",
  order_create: "OrderCreate",
  order_sync: "OrderSync",
  order_sign: "OrderSign",
  order_fetch: "OrderFetch",
  order_signing_reopen_next_action: "OrderSigningReopenNextAction",
  subscription_plans_fetch: "SubscriptionPlansFetch",
};
let obj = { STRIPE_ERROR_TYPES: null, STRIPE_ERROR_CODES: null };
let tmp2 = new LoggerDefault("ClientBillingError");
obj.STRIPE_ERROR_TYPES = new Set(["card_error", "api_connection_error", "validation_error"]);
const set = new Set(["card_error", "api_connection_error", "validation_error"]);
obj.STRIPE_ERROR_CODES = new Set([
  "email_invalid",
  "tax_id_invalid",
  "invalid_owner_name",
  "consumer_session_credentials_invalid",
  "consumer_session_expired",
  "rate_limit_exceeded",
  "payment_intent_payment_attempt_failed",
  "payment_method_provider_decline",
  "setup_intent_authentication_failure",
  "payment_intent_authentication_failure",
]);
let items = [
  BillingErrorDefault.Fields.CARD_NUMBER,
  BillingErrorDefault.Fields.CARD_CVC,
  BillingErrorDefault.Fields.CARD_EXPIRATION_DATE,
];
const set2 = new Set(items);
let closure_10 = ["google_pay.", "apple_pay."];
const set3 = new Set(["BraintreeError", "AdyenCheckoutError"]);
const re12 = /Failed to fetch|NetworkError|Load failed|Failed to load Stripe\.js/;
const LinkJsError = "LinkJsError";
const ljs002 = "ljs002";
const set4 = new Set([
  "PAYPAL_TOKENIZATION_REQUEST_ACTIVE",
  "VENMO_TOKENIZATION_REQUEST_ACTIVE",
  "PAYPAL_POPUP_OPEN_FAILED",
  "CLIENT_GATEWAY_NETWORK",
]);
let items1 = [/authentication/gi, "verification"];
const items2 = [items1, , ,];
const items3 = [/authoriz/gi, "approv"];
items2[1] = items3;
const items4 = [/token/gi, "tokn"];
items2[2] = items4;
const items5 = [/email/gi, "e_mail"];
items2[3] = items5;
let ClientBillingError;
class ClientBillingError extends Error {
  constructor(arg0, arg1) {
    classifyResult = ClientBillingError.classify(fn);
    tmp1 = new tmp(
      ClientBillingError.getSentryMessage(classifyResult),
      tmp4,
      tmp3,
      tmp2,
      new.target,
      ClientBillingError,
      classifyResult,
    );
    tmp1.classification = classifyResult;
    tmp1.source = global;
    tmp1.key = ClientBillingError.getKeyFor(tmp1.classification);
    tmp1.shouldReport = tmp1.getShouldReport();
    error = undefined;
    if (classifyResult.error instanceof Error) {
      error = classifyResult.error;
    }
    tmp1.cause = error;
    tmp1.name = "" + closure_7[global.site] + "Error[" + tmp1.key + "]";
    return tmp1;
  }
}
const prototype = ClientBillingError.prototype;
ClientBillingError["report"] = function report(source, cause, arg2) {
  if (typeof ClientBillingError === "function") {
    const classifyResult = ClientBillingError.classify(cause);
    const tmp6 = new tmp(ClientBillingError.getSentryMessage(classifyResult), tmp3, tmp2);
    tmp6.classification = classifyResult;
    tmp6.source = source;
    tmp6.key = ClientBillingError.getKeyFor(tmp6.classification);
    tmp6.shouldReport = tmp6.getShouldReport();
    const _Error = Error;
    let error;
    if (classifyResult.error instanceof Error) {
      error = classifyResult.error;
    }
    tmp6.cause = error;
    const _HermesInternal = HermesInternal;
    tmp6.name = "" + dependencyMap[source.site] + "Error[" + tmp6.key + "]";
    const _Error2 = Error;
    if (typeof Error.captureStackTrace === "function") {
      const _Error3 = Error;
      Error.captureStackTrace(tmp6, ClientBillingError.report);
    }
    const sentryOptions = tmp6.getSentryOptions(arg2);
    const obj2 = { fingerprint: null, tags: null };
    ({ fingerprint: obj3.fingerprint, tags: obj3.tags } = sentryOptions);
    if (closure_6) {
      const obj4 = { extra: sentryOptions.extra };
      let obj5 = obj4;
    } else {
      obj5 = {};
    }
    const merged = Object.assign(obj5);
    if (tmp6.shouldReport) {
      logger.error("reporting error to Sentry:", tmp6.name, obj2);
      const result = BillingUtils.captureBillingException(tmp6, sentryOptions);
    } else {
      logger.info("skipping Sentry report:", tmp6.name, obj2);
    }
    return tmp6;
  } else {
    throw new TypeError("Trying to call a non-function");
  }
};
ClientBillingError["classify"] = function classify(cause) {
  if (cause instanceof BillingErrorDefault) {
    const _Error = Error;
    if (cause.cause instanceof Error) {
      return ClientBillingError.classify(cause.cause);
    }
  }
  if (cause instanceof BillingErrorDefault) {
    const obj2 = { shape: "billing_error", error: cause };
    return obj2;
  } else {
    if (obj.isOfTypeStripeError(cause)) {
      const obj3 = { shape: "stripe_error", error: cause };
      return obj3;
    } else if (cause instanceof HTTPUtils.HTTPResponseError) {
      const obj4 = { shape: "http_error", error: cause };
      return obj4;
    } else {
      let tmp5 = typeof cause === "object";
      if (typeof cause === "object") {
        tmp5 = null !== cause;
      }
      if (tmp5) {
        tmp5 = "body" in cause && typeof cause.status === "number";
        const tmp6 = "body" in cause && typeof cause.status === "number";
      }
      if (tmp5) {
        const obj5 = { shape: "billing_error", error: null };
        const tmp27 = new BillingErrorDefault(cause);
        obj5.error = tmp27;
        return obj5;
      } else if (typeof cause === "string") {
        const obj6 = { shape: "string", error: cause };
        return obj6;
      } else {
        let tmp8 = null;
        if (typeof cause === "object") {
          tmp8 = null;
          if (null !== cause) {
            let code = cause.code;
            let tmp7 = null;
            if (typeof code === "string") {
              tmp7 = code;
            }
            tmp8 = tmp7;
          }
        }
        code = tmp8;
        if (null != tmp8) {
          if (closure_10.some((item) => code.startsWith(item))) {
            const obj7 = { shape: "stripe_wallet_exception", error: cause };
            let obj10 = obj7;
          }
          return obj10;
        }
        if (null != tmp8) {
          const _Error3 = Error;
          let tmp15 = cause instanceof Error;
          if (!tmp15) {
            let tmp10 = null;
            if (typeof cause === "object") {
              tmp10 = null;
              if (null !== cause) {
                const name = cause.name;
                let tmp11 = null;
                if (typeof name === "string") {
                  tmp11 = name;
                }
                tmp10 = tmp11;
              }
            }
            let tmp12 = null != tmp10;
            if (tmp12) {
              let tmp13 = null;
              if (typeof cause === "object") {
                tmp13 = null;
                if (null !== cause) {
                  const message = cause.message;
                  let tmp14 = null;
                  if (typeof message === "string") {
                    tmp14 = message;
                  }
                  tmp13 = tmp14;
                }
              }
              tmp12 = null != tmp13;
            }
            tmp15 = tmp12;
          }
          if (tmp15) {
            if (set3.has(cause.name)) {
              const obj8 = { shape: "gateway_sdk_error", error: cause };
              obj10 = obj8;
            }
          }
        }
        const _Error2 = Error;
        let tmp18 = cause instanceof Error;
        if (!tmp18) {
          let tmp19 = null;
          if (typeof cause === "object") {
            tmp19 = null;
            if (null !== cause) {
              const name2 = cause.name;
              let tmp20 = null;
              if (typeof name2 === "string") {
                tmp20 = name2;
              }
              tmp19 = tmp20;
            }
          }
          let tmp21 = null != tmp19;
          if (tmp21) {
            let tmp22 = null;
            if (typeof cause === "object") {
              tmp22 = null;
              if (null !== cause) {
                const message2 = cause.message;
                let tmp23 = null;
                if (typeof message2 === "string") {
                  tmp23 = message2;
                }
                tmp22 = tmp23;
              }
            }
            tmp21 = null != tmp22;
          }
          tmp18 = tmp21;
        }
        if (tmp18) {
          const obj9 = { shape: "error", error: cause };
          obj10 = obj9;
        } else {
          obj10 = { shape: "unknown", error: cause };
        }
      }
    }
    obj = BillingUtils;
  }
};
ClientBillingError["getBillingErrorFieldNames"] = function getBillingErrorFieldNames(error) {
  const keys = Object.keys(error.fields);
  const found = keys.filter((item) => "_misc" !== item);
  return found.sort();
};
ClientBillingError["getSentryMessage"] = function getSentryMessage(classifyResult) {
  const shape = classifyResult.shape;
  if ("string" === shape) {
    return classifyResult.error;
  } else if ("stripe_error" === shape) {
    ({ type, code: code2, message: message2 } = classifyResult.error);
    if (null != code2) {
      const _HermesInternal6 = HermesInternal;
      let combined = "Stripe " + type + " (" + code2 + ")";
    } else {
      const _HermesInternal5 = HermesInternal;
      combined = "Stripe " + type;
    }
    let combined1 = combined;
    if (null != message2) {
      combined1 = combined;
      if ("" !== message2) {
        const _HermesInternal7 = HermesInternal;
        combined1 = "" + combined + ": " + message2;
      }
    }
    return combined1;
  } else if ("billing_error" === shape) {
    ({ code, status } = classifyResult.error);
    const billingErrorFieldNames = ClientBillingError.getBillingErrorFieldNames(classifyResult.error);
    if (billingErrorFieldNames.length > 0) {
      const _HermesInternal4 = HermesInternal;
      let combined2 = "BillingError (field error: " + billingErrorFieldNames.join(", ") + ")";
    } else if (code > 0) {
      const _HermesInternal3 = HermesInternal;
      combined2 = "BillingError (code: " + code + ")";
    } else {
      let str4 = "";
      if (null != status) {
        const _HermesInternal2 = HermesInternal;
        str4 = " (HTTP " + status + ")";
      }
      combined2 = `BillingError${str4}`;
    }
    return combined2;
  } else if ("stripe_wallet_exception" === shape) {
    const _HermesInternal = HermesInternal;
    return "Stripe Wallet Exception (code: " + classifyResult.error.code + ")";
  } else {
    const error = classifyResult.error;
    let keyFor = null;
    if (typeof error === "object") {
      keyFor = null;
      if (null !== error) {
        const message = error.message;
        let tmp3 = null;
        if (typeof message === "string") {
          tmp3 = message;
        }
        keyFor = tmp3;
      }
    }
    if (null == keyFor) {
      keyFor = ClientBillingError.getKeyFor(classifyResult);
    }
    return keyFor;
  }
};
ClientBillingError["getKeyFor"] = function getKeyFor(classification) {
  const shape = classification.shape;
  if ("billing_error" === shape) {
    const error2 = classification.error;
    const billingErrorFieldNames = ClientBillingError.getBillingErrorFieldNames(error2);
    if (billingErrorFieldNames.length > 0) {
      const _HermesInternal5 = HermesInternal;
      return "field_error:" + billingErrorFieldNames.join("+");
    } else if (error2.code > 0) {
      const _String = String;
      return String(error2.code);
    } else if (null != error2.status) {
      const _HermesInternal4 = HermesInternal;
      return "http_" + error2.status;
    } else {
      let tmp7 = null;
      if (typeof error2 === "object") {
        tmp7 = null;
        if (null !== error2) {
          const name = error2.name;
          let tmp8 = null;
          if (typeof name === "string") {
            tmp8 = name;
          }
          tmp7 = tmp8;
        }
      }
      let str17 = "unknown";
      if (null != tmp7) {
        str17 = tmp7;
      }
      return str17;
    }
  } else if ("stripe_error" === shape) {
    const error = classification.error;
    if (null == error.code) {
      let type = error.type;
    } else {
      const _HermesInternal3 = HermesInternal;
      type = "" + error.type + ":" + error.code;
    }
    return type;
  } else if ("http_error" === shape) {
    const _HermesInternal2 = HermesInternal;
    return "http_" + classification.error.status;
  } else if ("stripe_wallet_exception" === shape) {
    return classification.error.code;
  } else if ("gateway_sdk_error" === shape) {
    const str9 = classification.error.name.toLowerCase();
    const replaced = classification.error.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");
    const _HermesInternal = HermesInternal;
    return "" + replaced.slice(0, 48) + ":" + classification.error.code;
  } else if ("string" === shape) {
    const str4 = classification.error.toLowerCase();
    const replaced1 = classification.error
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");
    return replaced1.slice(0, 48);
  } else if ("error" === shape) {
    return classification.error.name;
  } else {
    return "unknown" === shape ? "unknown" : undefined;
  }
};
ClientBillingError["isClosedCaptcha"] = function isClosedCaptcha(error) {
  let cause = error;
  if (error instanceof BillingErrorDefault) {
    cause = error.cause;
  }
  return cause instanceof SharedCaptchaUtils.CaptchaCancelError;
};
prototype["getShouldReport"] = function getShouldReport() {
  const self = this;
  const classification = this.classification;
  if (ClientBillingError.isClosedCaptcha(classification.error)) {
    return false;
  } else {
    const shape = classification.shape;
    if ("billing_error" === shape) {
      const error2 = classification.error;
      let tmp18 = error2.code !== BillingErrorDefault.ErrorCodes.INVALID_PAYMENT_SOURCE;
      if (tmp18) {
        const billingErrorFieldNames = ClientBillingError.getBillingErrorFieldNames(error2);
        let someResult = billingErrorFieldNames.some((item) => !set.has(item));
        if (!someResult) {
          someResult = !BillingUtils.isExpectedHttpClientError(error2);
        }
        tmp18 = someResult;
      }
      return tmp18;
    } else if ("stripe_error" === shape) {
      let str5 = classification.error;
      const STRIPE_ERROR_TYPES = ClientBillingError.STRIPE_ERROR_TYPES;
      const hasItem = STRIPE_ERROR_TYPES.has(str5.type);
      let tmp10 = !hasItem;
      if (!hasItem) {
        let tmp11 = "invalid_request_error" !== str5.type;
        if (!tmp11) {
          let tmp13 = null == str5.code;
          if (!tmp13) {
            const STRIPE_ERROR_CODES = ClientBillingError.STRIPE_ERROR_CODES;
            tmp13 = !STRIPE_ERROR_CODES.has(str5.code);
          }
          if (!tmp13) {
            tmp11 = tmp13;
          } else {
            if ("setup_intent_unexpected_state" !== str5.code) {
              if ("payment_intent_unexpected_state" === str5.code) {
                if (null != str5.payment_intent) {
                  let tmp14 = "canceled" !== str5.payment_intent.status;
                }
              }
              tmp14 = null != str5.code || !self.isStripeWalletSelected();
            }
            str5 = "canceled";
            tmp14 = "canceled" !== str5.setup_intent.status;
          }
        }
        tmp10 = tmp11;
      }
      return tmp10;
    } else if ("http_error" === shape) {
      return !BillingUtils.isExpectedHttpClientError(classification.error);
    } else if ("stripe_wallet_exception" === shape) {
      return false;
    } else if ("error" === shape) {
      const error = classification.error;
      const message = error.message;
      let tmp3 = error.name !== LinkJsError;
      if (!tmp3) {
        tmp3 = !message.includes(ljs002);
      }
      if (tmp3) {
        tmp3 = !re12.test(message);
      }
      return tmp3;
    } else if ("gateway_sdk_error" === shape) {
      return !set4.has(classification.error.code);
    } else {
      return true;
    }
  }
};
prototype["isStripeWalletSelected"] = function isStripeWalletSelected() {
  let BooleanResult = Boolean(this.source.isStripeWallet);
  if (!BooleanResult) {
    BooleanResult = this.source.selectedElementType === PaymentSourceTypes.PAYMENT_REQUEST;
  }
  return BooleanResult;
};
prototype["getApiError"] = function getApiError() {
  const classification = this.classification;
  const shape = classification.shape;
  if ("billing_error" === shape) {
    return classification.error;
  } else if ("http_error" === shape) {
    const tmp6 = new BillingErrorDefault(classification.error);
    return tmp6;
  } else {
    return null;
  }
};
prototype["getErrorTags"] = function getErrorTags() {
  const classification = this.classification;
  const shape = classification.shape;
  if ("billing_error" === shape) {
    const obj2 = { error_code: null, has_field_error: null, http_status: null };
    const _String2 = String;
    obj2.error_code = String(classification.error.code);
    const _String3 = String;
    obj2.has_field_error = String(ClientBillingError.getBillingErrorFieldNames(classification.error).length > 0);
    let StringResult = null;
    if (null != classification.error.status) {
      const _String4 = String;
      StringResult = String(classification.error.status);
    }
    obj2.http_status = StringResult;
    return obj2;
  } else if ("stripe_error" === shape) {
    const obj3 = {
      stripe_error_type: classification.error.type,
      stripe_error_code: classification.error.code,
      stripe_decline_code: classification.error.decline_code,
      setup_intent_status: null,
      payment_intent_status: null,
    };
    let status = null;
    if (null != classification.error.setup_intent) {
      status = classification.error.setup_intent.status;
    }
    obj3.setup_intent_status = status;
    let status1 = null;
    if (null != classification.error.payment_intent) {
      status1 = classification.error.payment_intent.status;
    }
    obj3.payment_intent_status = status1;
    return obj3;
  } else if ("http_error" === shape) {
    const obj4 = { http_status: null };
    const _String = String;
    obj4.http_status = String(classification.error.status);
    return obj4;
  } else if ("stripe_wallet_exception" === shape) {
    const obj5 = { wallet_code: classification.error.code };
    return obj5;
  } else if ("gateway_sdk_error" === shape) {
    const obj6 = { gateway_error_name: classification.error.name, gateway_error_code: classification.error.code };
    return obj6;
  } else if ("error" === shape) {
    obj = { error_name: classification.error.name };
    return obj;
  } else {
    return {};
  }
};
prototype["getRawErrorExtra"] = function getRawErrorExtra() {
  const classification = this.classification;
  const shape = classification.shape;
  if ("billing_error" === shape) {
    obj = { raw_error: null };
    const obj2 = { code: null, status: null, message: null, fields: null };
    ({ code: obj14.code, status: obj14.status, message: obj14.message } = classification.error);
    obj2.fields = ClientBillingError.getBillingErrorFieldNames(classification.error);
    const _Object14 = Object;
    const _Object15 = Object;
    const entries = Object.entries(obj2);
    obj.raw_error = Object.fromEntries(
      entries.map((item) => {
        [tmp, arr] = item;
        if (typeof arr === "string") {
          items = [
            tmp,
            items2.reduce((acc, item) => {
              [tmp] = item;
              return acc.replace(tmp, (str) => {
                if (str === str.toUpperCase()) {
                  let formatted = closure_1_0.toUpperCase();
                } else {
                  formatted = closure_1_0;
                }
                return formatted;
              });
            }, arr),
          ];
          let tmp2 = items;
        } else {
          const _Array = Array;
          const items1 = [tmp];
          if (Array.isArray(arr)) {
            items1[1] = arr.map((item) => {
              let reduced = item;
              if (typeof item === "string") {
                reduced = closure_1_16.reduce((acc, item) => {
                  [tmp] = item;
                  return acc.replace(tmp, (str) => {
                    if (str === str.toUpperCase()) {
                      let formatted = closure_1_0.toUpperCase();
                    } else {
                      formatted = closure_1_0;
                    }
                    return formatted;
                  });
                }, item);
              }
              return reduced;
            });
            tmp2 = items1;
          } else {
            items1[1] = arr;
            tmp2 = items1;
          }
        }
        return tmp2;
      }),
    );
    return obj;
  } else if ("stripe_error" === shape) {
    const obj3 = { raw_error: null };
    ({
      type: obj12.type,
      code: obj12.code,
      decline_code: obj12.decline_code,
      param: obj12.param,
      doc_url: obj12.doc_url,
      message: obj12.message,
    } = classification.error);
    const _Object12 = Object;
    const _Object13 = Object;
    const entries1 = Object.entries({
      type: null,
      code: null,
      decline_code: null,
      param: null,
      doc_url: null,
      message: null,
    });
    obj3.raw_error = Object.fromEntries(
      entries1.map((item) => {
        [tmp, arr] = item;
        if (typeof arr === "string") {
          items = [
            tmp,
            items2.reduce((acc, item) => {
              [tmp] = item;
              return acc.replace(tmp, (str) => {
                if (str === str.toUpperCase()) {
                  let formatted = closure_1_0.toUpperCase();
                } else {
                  formatted = closure_1_0;
                }
                return formatted;
              });
            }, arr),
          ];
          let tmp2 = items;
        } else {
          const _Array = Array;
          const items1 = [tmp];
          if (Array.isArray(arr)) {
            items1[1] = arr.map((item) => {
              let reduced = item;
              if (typeof item === "string") {
                reduced = closure_1_16.reduce((acc, item) => {
                  [tmp] = item;
                  return acc.replace(tmp, (str) => {
                    if (str === str.toUpperCase()) {
                      let formatted = closure_1_0.toUpperCase();
                    } else {
                      formatted = closure_1_0;
                    }
                    return formatted;
                  });
                }, item);
              }
              return reduced;
            });
            tmp2 = items1;
          } else {
            items1[1] = arr;
            tmp2 = items1;
          }
        }
        return tmp2;
      }),
    );
    return obj3;
  } else if ("http_error" === shape) {
    const obj7 = { raw_error: null };
    ({ status: obj10.status, method: obj10.method, message: obj10.message } = classification.error);
    const _Object10 = Object;
    const _Object11 = Object;
    const entries2 = Object.entries({ status: null, method: null, message: null });
    obj7.raw_error = Object.fromEntries(
      entries2.map((item) => {
        [tmp, arr] = item;
        if (typeof arr === "string") {
          items = [
            tmp,
            items2.reduce((acc, item) => {
              [tmp] = item;
              return acc.replace(tmp, (str) => {
                if (str === str.toUpperCase()) {
                  let formatted = closure_1_0.toUpperCase();
                } else {
                  formatted = closure_1_0;
                }
                return formatted;
              });
            }, arr),
          ];
          let tmp2 = items;
        } else {
          const _Array = Array;
          const items1 = [tmp];
          if (Array.isArray(arr)) {
            items1[1] = arr.map((item) => {
              let reduced = item;
              if (typeof item === "string") {
                reduced = closure_1_16.reduce((acc, item) => {
                  [tmp] = item;
                  return acc.replace(tmp, (str) => {
                    if (str === str.toUpperCase()) {
                      let formatted = closure_1_0.toUpperCase();
                    } else {
                      formatted = closure_1_0;
                    }
                    return formatted;
                  });
                }, item);
              }
              return reduced;
            });
            tmp2 = items1;
          } else {
            items1[1] = arr;
            tmp2 = items1;
          }
        }
        return tmp2;
      }),
    );
    return obj7;
  } else if ("stripe_wallet_exception" === shape) {
    const obj11 = { raw_error: null };
    ({ code: obj8.code, message: obj8.message } = classification.error);
    const _Object8 = Object;
    const _Object9 = Object;
    const entries3 = Object.entries({ code: null, message: null });
    obj11.raw_error = Object.fromEntries(
      entries3.map((item) => {
        [tmp, arr] = item;
        if (typeof arr === "string") {
          items = [
            tmp,
            items2.reduce((acc, item) => {
              [tmp] = item;
              return acc.replace(tmp, (str) => {
                if (str === str.toUpperCase()) {
                  let formatted = closure_1_0.toUpperCase();
                } else {
                  formatted = closure_1_0;
                }
                return formatted;
              });
            }, arr),
          ];
          let tmp2 = items;
        } else {
          const _Array = Array;
          const items1 = [tmp];
          if (Array.isArray(arr)) {
            items1[1] = arr.map((item) => {
              let reduced = item;
              if (typeof item === "string") {
                reduced = closure_1_16.reduce((acc, item) => {
                  [tmp] = item;
                  return acc.replace(tmp, (str) => {
                    if (str === str.toUpperCase()) {
                      let formatted = closure_1_0.toUpperCase();
                    } else {
                      formatted = closure_1_0;
                    }
                    return formatted;
                  });
                }, item);
              }
              return reduced;
            });
            tmp2 = items1;
          } else {
            items1[1] = arr;
            tmp2 = items1;
          }
        }
        return tmp2;
      }),
    );
    return obj11;
  } else if ("gateway_sdk_error" === shape) {
    const obj27 = { raw_error: null };
    ({ name: obj6.name, code: obj6.code, message: obj6.message } = classification.error);
    const _Object6 = Object;
    const _Object7 = Object;
    const entries4 = Object.entries({ name: null, code: null, message: null });
    obj27.raw_error = Object.fromEntries(
      entries4.map((item) => {
        [tmp, arr] = item;
        if (typeof arr === "string") {
          items = [
            tmp,
            items2.reduce((acc, item) => {
              [tmp] = item;
              return acc.replace(tmp, (str) => {
                if (str === str.toUpperCase()) {
                  let formatted = closure_1_0.toUpperCase();
                } else {
                  formatted = closure_1_0;
                }
                return formatted;
              });
            }, arr),
          ];
          let tmp2 = items;
        } else {
          const _Array = Array;
          const items1 = [tmp];
          if (Array.isArray(arr)) {
            items1[1] = arr.map((item) => {
              let reduced = item;
              if (typeof item === "string") {
                reduced = closure_1_16.reduce((acc, item) => {
                  [tmp] = item;
                  return acc.replace(tmp, (str) => {
                    if (str === str.toUpperCase()) {
                      let formatted = closure_1_0.toUpperCase();
                    } else {
                      formatted = closure_1_0;
                    }
                    return formatted;
                  });
                }, item);
              }
              return reduced;
            });
            tmp2 = items1;
          } else {
            items1[1] = arr;
            tmp2 = items1;
          }
        }
        return tmp2;
      }),
    );
    return obj27;
  } else if ("error" === shape) {
    const obj29 = { raw_error: null };
    ({ name: obj4.name, message: obj4.message } = classification.error);
    const _Object4 = Object;
    const _Object5 = Object;
    const entries5 = Object.entries({ name: null, message: null });
    obj29.raw_error = Object.fromEntries(
      entries5.map((item) => {
        [tmp, arr] = item;
        if (typeof arr === "string") {
          items = [
            tmp,
            items2.reduce((acc, item) => {
              [tmp] = item;
              return acc.replace(tmp, (str) => {
                if (str === str.toUpperCase()) {
                  let formatted = closure_1_0.toUpperCase();
                } else {
                  formatted = closure_1_0;
                }
                return formatted;
              });
            }, arr),
          ];
          let tmp2 = items;
        } else {
          const _Array = Array;
          const items1 = [tmp];
          if (Array.isArray(arr)) {
            items1[1] = arr.map((item) => {
              let reduced = item;
              if (typeof item === "string") {
                reduced = closure_1_16.reduce((acc, item) => {
                  [tmp] = item;
                  return acc.replace(tmp, (str) => {
                    if (str === str.toUpperCase()) {
                      let formatted = closure_1_0.toUpperCase();
                    } else {
                      formatted = closure_1_0;
                    }
                    return formatted;
                  });
                }, item);
              }
              return reduced;
            });
            tmp2 = items1;
          } else {
            items1[1] = arr;
            tmp2 = items1;
          }
        }
        return tmp2;
      }),
    );
    return obj29;
  } else if ("string" === shape) {
    return {};
  } else if ("unknown" === shape) {
    if (null != classification.error) {
      const obj31 = { raw_error_keys: null, raw_error_message: null };
      const _Object = Object;
      obj31.raw_error_keys = Object.keys(classification.error);
      const error = classification.error;
      let tmp3 = null;
      if (typeof error === "object") {
        tmp3 = null;
        if (null !== error) {
          const message = error.message;
          let tmp4 = null;
          if (typeof message === "string") {
            tmp4 = message;
          }
          tmp3 = tmp4;
        }
      }
      obj31.raw_error_message = tmp3;
      const _Object2 = Object;
      const _Object3 = Object;
      const entries6 = Object.entries(obj31);
      let fromEntriesResult = Object.fromEntries(
        entries6.map((item) => {
          [tmp, arr] = item;
          if (typeof arr === "string") {
            items = [
              tmp,
              items2.reduce((acc, item) => {
                [tmp] = item;
                return acc.replace(tmp, (str) => {
                  if (str === str.toUpperCase()) {
                    let formatted = closure_1_0.toUpperCase();
                  } else {
                    formatted = closure_1_0;
                  }
                  return formatted;
                });
              }, arr),
            ];
            let tmp2 = items;
          } else {
            const _Array = Array;
            const items1 = [tmp];
            if (Array.isArray(arr)) {
              items1[1] = arr.map((item) => {
                let reduced = item;
                if (typeof item === "string") {
                  reduced = closure_1_16.reduce((acc, item) => {
                    [tmp] = item;
                    return acc.replace(tmp, (str) => {
                      if (str === str.toUpperCase()) {
                        let formatted = closure_1_0.toUpperCase();
                      } else {
                        formatted = closure_1_0;
                      }
                      return formatted;
                    });
                  }, item);
                }
                return reduced;
              });
              tmp2 = items1;
            } else {
              items1[1] = arr;
              tmp2 = items1;
            }
          }
          return tmp2;
        }),
      );
    } else {
      fromEntriesResult = {};
    }
    return fromEntriesResult;
  }
};
prototype["getUserFacingBillingError"] = function getUserFacingBillingError(arg0) {
  obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  let flag = obj.returnFallbackBillingError;
  if (flag === undefined) {
    flag = false;
  }
  const self = this;
  const customerMessage = this.source.customerMessage;
  if (null != customerMessage) {
    const tmp15 = new BillingErrorDefault(customerMessage);
    return tmp15;
  } else if ("billing_error" === self.classification.shape) {
    return self.classification.error;
  } else {
    const apiError = self.getApiError();
    let status;
    if (apiError != null) {
      status = apiError.status;
    }
    if (null != status) {
      if (apiError.status < 500) {
        let tmp2 = apiError;
        if (apiError.code <= 0) {
          tmp2 = apiError;
        }
      }
      return tmp2;
    }
    let tmp62 = null;
    if (flag) {
      const intl = util.intl;
      tmp62 = new BillingErrorDefault(intl.string(util.t["5mlOCW"]));
    }
    tmp2 = tmp62;
  }
};
prototype["getUserFacingMessage"] = function getUserFacingMessage() {
  return this.getUserFacingBillingError({ returnFallbackBillingError: true }).message;
};
prototype["getSentryOptions"] = function getSentryOptions(arg0) {
  const self = this;
  ({ site, selectedElementType, tags, extra } = this.source);
  obj = { source: site, error_shape: this.classification.shape, error_key: this.key };
  const merged = Object.assign(this.getErrorTags());
  let tmp2 = null;
  if (null != selectedElementType) {
    tmp2 = PaymentSourceTypes[selectedElementType];
  }
  const obj2 = { tags: null, fingerprint: null, extra: null };
  obj.selected_element_type = tmp2;
  const merged1 = Object.assign(tags);
  const entries = Object.entries(obj);
  obj2.tags = Object.fromEntries(entries.filter((item) => null != _slicedToArray(item, 2)[1]));
  items = [site, self.key];
  obj2.fingerprint = items;
  const merged2 = Object.assign(extra);
  const merged3 = Object.assign(arg0);
  const merged4 = Object.assign(self.getRawErrorExtra());
  obj2.extra = {};
  return obj2;
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/billing/errors/ClientBillingError.tsx");

export { ClientBillingError };
