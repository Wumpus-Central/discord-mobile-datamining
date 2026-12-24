// discord_app/modules/premium/UserOfferActionCreators.tsx
import DispatcherDefault from "../../Dispatcher.tsx";
import HTTPUtils from "../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import PlatformUtils from "../../utils/PlatformUtils.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import UserDiscountOfferRecord from "../user_offers/records/UserDiscountOfferRecord.tsx";
import UserTrialOfferRecord from "../user_offers/records/UserTrialOfferRecord.tsx";
import UserOfferStore from "../../stores/billing/UserOfferStore.tsx";

const require = globalThis.__r;

require = fn;
function getPaymentGateway() {
  if (obj.isAndroid()) {
    let GOOGLE = constants2.GOOGLE;
  } else {
    GOOGLE = null;
    if (tmpResult.isIOS()) {
      GOOGLE = constants2.APPLE_ADVANCED_COMMERCE;
    }
    tmpResult = PlatformUtils;
  }
  return GOOGLE;
}
let closure_12 = async function _fetchUserOffer(arg0) {
  if (c14 === 2) {
    c14 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj4 = { value, done: true };
      return obj4;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c14 = 2;
      if (0 === c13) {
        if (arg0 === 1) {
          c14 = 3;
          throw value;
        } else if (arg0 === 2) {
          c14 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_10 = tmp3;
          closure_9 = tmp7;
          closure_137_1 = undefined;
          closure_137_2 = undefined;
          closure_137_3 = undefined;
          closure_137_4 = undefined;
          closure_137_0 = closure_0;
          let flag = closure_1;
          if (closure_1 === undefined) {
            flag = true;
          }
          closure_137_1 = flag;
          let obj7 = closure_2;
          if (closure_2 === undefined) {
            obj7 = { offerId: "useEffect" };
          }
          closure_137_2 = obj7;
          closure_137_3 = closure_3;
          closure_137_4 = closure_4;
          let offerId;
          closure_137_6 = undefined;
          closure_137_7 = undefined;
          closure_137_8 = undefined;
          closure_137_9 = undefined;
          closure_137_10 = undefined;
          let available_nudge;
          closure_137_12 = undefined;
          c13 = 1;
          c14 = 1;
          return { value: "formatToPlainString", done: null };
        }
      } else if (1 === tmp7) {
        if (arg0 === 1) {
          c14 = 3;
          throw value;
        } else if (arg0 === 2) {
          c14 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else if (closure_137_1) {
          closure_138_1(closure_138_2[7]).dispatch({ type: "BILLING_USER_OFFER_FETCH_START" });
          c12 = 1;
          if (null != closure_137_0) {
            const obj12 = { call_location: closure_137_0 };
            closure_138_1(closure_138_2[8]).track(closure_138_8.FETCH_USER_OFFER_STARTED, obj12);
            const obj11 = closure_138_1(closure_138_2[8]);
          }
          offerId = closure_137_2.offerId;
          closure_137_6 = closure_138_11();
          if (null == closure_137_6) {
            if (null == offerId) {
              let obj13 = { allow_triggers: false };
            }
            closure_137_7 = obj13;
            const HTTP = closure_138_0(closure_138_2[9]).HTTP;
            const request = {
              url: closure_138_9.USER_OFFER,
              body: closure_137_7,
              rejectWithError: true,
              retries: null,
            };
            let retries;
            if (null != closure_137_3) {
              retries = closure_137_3.retries;
            }
            request.retries = retries;
            c13 = 3;
            c14 = 1;
            const obj14 = { value: HTTP.post(request), done: false };
            return obj14;
          }
          const obj15 = { payment_gateway: closure_137_6, offer_id: offerId, allow_triggers: false };
          obj13 = obj15;
          const obj10 = closure_138_1(closure_138_2[7]);
        } else {
          c14 = 3;
          return { value: false, done: true };
        }
      } else if (2 === tmp7) {
        c12 = 0;
        closure_138_1(closure_138_2[7]).dispatch({ type: "BILLING_USER_OFFER_FETCH_FAIL" });
        c14 = 3;
        return { value: false, done: true };
      } else if (arg0 === 1) {
        c14 = 3;
        throw value;
      } else if (arg0 === 2) {
        c12 = 0;
        c14 = 3;
        const obj16 = { value, done: true };
        return obj16;
      } else {
        const body = value.body;
        closure_5 = body;
        if (body == null) {
          closure_5 = {};
        }
        closure_137_8 = closure_5;
        const user_trial_offer = closure_137_8.user_trial_offer;
        c6 = user_trial_offer;
        if (user_trial_offer == null) {
          c6 = null;
        }
        closure_137_9 = c6;
        const user_discount_offer = closure_137_8.user_discount_offer;
        c7 = user_discount_offer;
        if (user_discount_offer == null) {
          c7 = null;
        }
        closure_137_10 = c7;
        available_nudge = closure_137_8.available_nudge;
        if (null != offerId) {
          if (null != closure_137_10) {
            if (closure_137_10.discount_id !== offerId) {
              const _Error = Error;
              const error = new Error("Returned user discount offer does not match offer ID request parameter");
              closure_137_12 = error;
              const obj17 = { extra: null };
              const obj18 = { offer_id: offerId, user_discount_offer: closure_137_10 };
              obj17.extra = obj18;
              const merged = Object.assign(closure_137_4);
              closure_138_1(closure_138_2[10]).captureException(closure_137_12, obj17);
              throw closure_137_12;
            }
          }
        }
        let result = null == closure_137_9;
        if (result) {
          result = closure_138_0(closure_138_2[11]).UNSAFE_isDismissibleContentDismissed(
            closure_138_0(closure_138_2[12]).DismissibleContent.NAGBAR_NOTICE_PREMIUM_TIER_TWO_TRIAL_ENDING,
          );
          const obj = closure_138_0(closure_138_2[11]);
        }
        if (result) {
          const result1 = closure_138_0(closure_138_2[13]).removeDismissedContent(
            closure_138_0(closure_138_2[12]).DismissibleContent.NAGBAR_NOTICE_PREMIUM_TIER_TWO_TRIAL_ENDING,
          );
          const obj2 = closure_138_0(closure_138_2[13]);
        }
        let fromServer = null;
        if (null != closure_137_9) {
          fromServer = closure_138_5.createFromServer(closure_137_9);
        }
        const obj19 = {
          type: "BILLING_USER_OFFER_FETCH_SUCCESS",
          userTrialOffer: fromServer,
          userDiscountOffer: null,
          shouldTriggerOffer: null,
          offerCreated: null,
          availableNudge: null,
        };
        let fromServer1 = null;
        if (null != closure_137_10) {
          fromServer1 = closure_138_4.createFromServer(closure_137_10);
        }
        obj19.userDiscountOffer = fromServer1;
        const should_trigger_offer = closure_137_8.should_trigger_offer;
        let shouldTriggerOffer = should_trigger_offer;
        if (should_trigger_offer == null) {
          shouldTriggerOffer = null;
        }
        obj19.shouldTriggerOffer = shouldTriggerOffer;
        obj19.offerCreated = true === closure_137_8.offer_created;
        if (available_nudge === closure_138_7.LARGE_FILE_UPLOADS) {
          let tmp66 = available_nudge;
        } else {
          tmp66 = null;
        }
        obj19.availableNudge = tmp66;
        closure_138_1(closure_138_2[7]).dispatch(obj19);
        c12 = 0;
        c14 = 3;
        return { value: true, done: true };
      }
    } catch (tmp125) {
      closure_11 = tmp125;
      if (tmp4 === c12) {
        c14 = tmp2;
        throw tmp125;
      } else {
        c13 = tmp;
      }
    }
  }
};
let closure_13 = async function _fetchExistingChurnDiscountOffer() {
  closure_2 = tmp3;
  DispatcherDefault.dispatch({ type: "BILLING_USER_OFFER_FETCH_START" });
  const HTTP = require("HTTPUtils").HTTP;
  await HTTP.get({ url: constants.CHURN_USER_OFFER, rejectWithError: true });
  closure_130_1(closure_130_2[7]).dispatch({ type: "BILLING_USER_OFFER_FETCH_FAIL" });
  await "JSON";
  const offer = value.body.offer;
  c0 = offer;
  if (offer == null) {
    c0 = null;
  }
  closure_129_0 = c0;
  let fromServer = null;
  if (null != closure_129_0) {
    fromServer = closure_130_4.createFromServer(closure_129_0);
  }
  closure_129_1 = fromServer;
  closure_130_1(closure_130_2[7]).dispatch({
    type: "BILLING_USER_OFFER_FETCH_SUCCESS",
    userDiscountOffer: closure_129_1,
  });
  return { userDiscountOffer: closure_129_1 };
};
let closure_14 = async function _fetchChurnDiscountOffer() {
  closure_2 = tmp3;
  closure_129_0 = null;
  const HTTP = require("HTTPUtils").HTTP;
  await HTTP.post({ url: constants.CHURN_USER_OFFER, rejectWithError: true });
  if (1 === tmp7) {
    c4 = 0;
    c6 = 3;
  } else if (arg0 === 1) {
    c6 = 3;
    throw value;
  } else if (arg0 !== 2) {
    const offer = value.body.offer;
    c0 = offer;
    if (offer == null) {
      c0 = null;
    }
    closure_129_1 = c0;
    if (null != closure_129_1) {
      closure_129_0 = closure_130_4.createFromServer(closure_129_1);
      closure_130_1(closure_130_2[7]).dispatch({
        type: "BILLING_USER_OFFER_FETCH_SUCCESS",
        userDiscountOffer: closure_129_0,
      });
      closure_130_1(closure_130_2[7]);
    }
    c4 = 0;
  }
  return value;
};
const HighIntentNudgeType = fn(1394).HighIntentNudgeType;
const Constants = fn(1071);
({ AnalyticEvents: closure_8, Endpoints: closure_9, PaymentGateways: closure_10 } = Constants);
const size = fn(2);
let result = size.fileFinishedImporting("modules/premium/UserOfferActionCreators.tsx");

export function fetchUserOffer() {
  const self = this;
  const apply = closure_12.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function fetchExistingChurnDiscountOffer() {
  const self = this;
  const apply = closure_13.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function fetchChurnDiscountOffer() {
  const self = this;
  const apply = closure_14.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function acknowledgeUserOffer(hasAcknowledged, userDiscountOffer) {
  let id;
  if (null != hasAcknowledged) {
    if (!hasAcknowledged.hasAcknowledged) {
      id = hasAcknowledged.id;
    }
  }
  let id1;
  if (null != userDiscountOffer) {
    if (!userDiscountOffer.hasAcknowledged()) {
      id1 = userDiscountOffer.id;
    }
  }
  const HTTP = HTTPUtils.HTTP;
  const request = { url: constants.USER_OFFER_ACKNOWLEDGED, body: null, oldFormErrors: true, rejectWithError: false };
  let obj = { user_trial_offer_id: id, user_discount_offer_id: id1, payment_gateway: null };
  if (obj3.isAndroid()) {
    let GOOGLE = constants2.GOOGLE;
  } else {
    GOOGLE = null;
    if (tmp3Result.isIOS()) {
      GOOGLE = constants2.APPLE_ADVANCED_COMMERCE;
    }
    tmp3Result = PlatformUtils;
  }
  obj.payment_gateway = GOOGLE;
  request.body = obj;
  obj3 = PlatformUtils;
  const postResult = HTTP.post(request);
  return HTTP.post(request)
    .then((body) => {
      let user_discount = body.body.user_discount;
      if (user_discount == null) {
        user_discount = null;
      }
      let user_discount_offer = body.body.user_discount_offer;
      if (user_discount_offer == null) {
        user_discount_offer = null;
      }
      let user_trial_offer = body.body.user_trial_offer;
      if (user_trial_offer == null) {
        user_trial_offer = null;
      }
      let fromServer = null;
      if (null != user_trial_offer) {
        fromServer = UserTrialOfferRecord.createFromServer(user_trial_offer);
      }
      const obj2 = {
        type: "BILLING_USER_OFFER_ACKNOWLEDGED_SUCCESS",
        userTrialOffer: fromServer,
        userDiscount: null,
        userDiscountOffer: null,
      };
      let fromServer1 = null;
      if (null != user_discount) {
        fromServer1 = UserDiscountOfferRecord.createFromServer(user_discount);
      }
      obj2.userDiscount = fromServer1;
      let fromServer2 = null;
      if (null != user_discount_offer) {
        fromServer2 = UserDiscountOfferRecord.createFromServer(user_discount_offer);
      }
      obj2.userDiscountOffer = fromServer2;
      DispatcherDefault.dispatch(obj2);
    })
    .catch((error) => {
      if (404 === error.status) {
        DispatcherDefault.dispatch({
          type: "BILLING_USER_OFFER_ACKNOWLEDGED_SUCCESS",
          userTrialOffer: null,
          userDiscount: null,
          userDiscountOffer: null,
        });
      }
    });
}
export function triggerUserOffer(triggerType, trigger_location_stack, fn) {
  let _JSON = triggerType;
  _require = triggerType;
  if (UserOfferStore.canTriggerUserOffer(triggerType)) {
    let then = dependencyMap;
    const obj3 = { type: "BILLING_USER_OFFER_TRIGGER_ATTEMPT", triggerType: _JSON };
    DispatcherDefault.dispatch(obj3);
    let tmp5;
    if (fn != null) {
      tmp5 = fn();
    }
    let postResult = _require;
    if (obj4.isAndroid()) {
      let GOOGLE = constants2.GOOGLE;
    } else {
      GOOGLE = null;
      if (postResultResult.isIOS()) {
        GOOGLE = constants2.APPLE_ADVANCED_COMMERCE;
      }
      postResultResult = postResult(1383);
    }
    const obj5 = {
      payment_gateway: GOOGLE,
      trigger_type: _JSON,
      trigger_location_stack,
      trigger_metadata: null,
      trigger_uptime_app: null,
    };
    _JSON = JSON;
    obj5.trigger_metadata = JSON.stringify(tmp5);
    obj5.trigger_uptime_app = UserOfferStore.getUptimeForTrigger();
    const HTTP = postResult(1289).HTTP;
    const request = { url: constants.USER_OFFER_TRIGGER, body: obj5, rejectWithError: true };
    postResult = HTTP.post(request);
    then = postResult.then;
    then((body) => {
      body = body.body;
      const offer = body.offer;
      let user_trial_offer;
      if (offer != null) {
        user_trial_offer = offer.user_trial_offer;
      }
      const offer2 = body.offer;
      let user_discount_offer;
      if (offer2 != null) {
        user_discount_offer = offer2.user_discount_offer;
      }
      const obj2 = {
        type: "BILLING_USER_OFFER_TRIGGER_SUCCESS",
        triggerType,
        retryAfter: body.retry_after,
        triggerSuccess: body.trigger_success,
        userTrialOffer: null,
        userDiscountOffer: null,
        offerCreated: null,
      };
      let fromServer = null;
      if (null != user_trial_offer) {
        fromServer = UserTrialOfferRecord.createFromServer(user_trial_offer);
      }
      obj2.userTrialOffer = fromServer;
      let fromServer1 = null;
      if (null != user_discount_offer) {
        fromServer1 = UserDiscountOfferRecord.createFromServer(user_discount_offer);
      }
      obj2.userDiscountOffer = fromServer1;
      obj2.offerCreated = true === body.offer_created;
      DispatcherDefault.dispatch(obj2);
    });
    obj4 = require("PlatformUtils");
  }
}
