// discord_app/modules/virtual_currency/VirtualCurrencyActionCreators.tsx
import DispatcherDefault from "../../Dispatcher.tsx";
import HTTPUtils from "../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
let closure_5 = async function _fetchVirtualCurrencyBalance() {
  if (c5 === 2) {
    c5 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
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
          closure_1 = tmp3;
          closure_0 = tmp7;
          closure_128_0 = undefined;
          let balance;
          closure_128_2 = undefined;
          DispatcherDefault.dispatch({ type: "VIRTUAL_CURRENCY_BALANCE_FETCH" });
          c3 = 1;
          const HTTP = HTTPUtils.HTTP;
          const obj4 = { url: constants.VIRTUAL_CURRENCY_USER_BALANCE, rejectWithError: false };
          c4 = 2;
          c5 = 1;
          const obj6 = { value: HTTP.get(obj4), done: false };
          return obj6;
        }
      } else if (1 === tmp7) {
        c3 = 0;
        closure_128_3 = closure_2;
        if (closure_128_3 instanceof closure_129_0(closure_129_2[4]).BillingError) {
          let billingError = closure_128_3;
        } else {
          billingError = new closure_129_0(closure_129_2[4]).BillingError(closure_128_3);
        }
        closure_128_2 = billingError;
        const obj7 = { type: "VIRTUAL_CURRENCY_BALANCE_FETCH_FAIL", error: closure_128_2 };
        closure_129_1(closure_129_2[2]).dispatch(obj7);
        c5 = 3;
        const obj5 = closure_129_1(closure_129_2[2]);
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 0;
        c5 = 3;
        const obj8 = { value, done: true };
        return obj8;
      } else {
        closure_128_0 = value;
        balance = closure_128_0.body.balance;
        const obj9 = { type: "VIRTUAL_CURRENCY_BALANCE_FETCH_SUCCESS", balance };
        closure_129_1(closure_129_2[2]).dispatch(obj9);
        c3 = 0;
        c5 = 3;
        const obj11 = { value: closure_128_0.body, done: true };
        return obj11;
      }
    } catch (tmp37) {
      closure_2 = tmp37;
      if (tmp4 === c3) {
        c5 = tmp2;
        throw tmp37;
      } else {
        c4 = tmp;
      }
    }
  }
};
let closure_6 = async function _fetchVirtualCurrencyTotalRedeemed() {
  if (c5 === 2) {
    c5 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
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
          closure_1 = tmp3;
          closure_0 = tmp7;
          closure_128_0 = undefined;
          let total_redeemed;
          closure_128_2 = undefined;
          DispatcherDefault.dispatch({ type: "VIRTUAL_CURRENCY_TOTAL_REDEEMED_FETCH" });
          c3 = 1;
          const HTTP = HTTPUtils.HTTP;
          const obj4 = { url: constants.VIRTUAL_CURRENCY_USER_TOTAL_REDEEMED, rejectWithError: false };
          c4 = 2;
          c5 = 1;
          const obj6 = { value: HTTP.get(obj4), done: false };
          return obj6;
        }
      } else if (1 === tmp7) {
        c3 = 0;
        closure_128_3 = closure_2;
        if (closure_128_3 instanceof closure_129_0(closure_129_2[4]).BillingError) {
          let billingError = closure_128_3;
        } else {
          billingError = new closure_129_0(closure_129_2[4]).BillingError(closure_128_3);
        }
        closure_128_2 = billingError;
        const obj7 = { type: "VIRTUAL_CURRENCY_TOTAL_REDEEMED_FETCH_FAIL", error: closure_128_2 };
        closure_129_1(closure_129_2[2]).dispatch(obj7);
        c5 = 3;
        const obj5 = closure_129_1(closure_129_2[2]);
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 0;
        c5 = 3;
        const obj8 = { value, done: true };
        return obj8;
      } else {
        closure_128_0 = value;
        total_redeemed = closure_128_0.body.total_redeemed;
        const obj9 = { type: "VIRTUAL_CURRENCY_TOTAL_REDEEMED_FETCH_SUCCESS", totalRedeemed: total_redeemed };
        closure_129_1(closure_129_2[2]).dispatch(obj9);
        c3 = 0;
        c5 = 3;
        const obj11 = { value: closure_128_0.body, done: true };
        return obj11;
      }
    } catch (tmp37) {
      closure_2 = tmp37;
      if (tmp4 === c3) {
        c5 = tmp2;
        throw tmp37;
      } else {
        c4 = tmp;
      }
    }
  }
};
const Endpoints = fn(1071).Endpoints;
const size = fn(2);
const result = size.fileFinishedImporting("modules/virtual_currency/VirtualCurrencyActionCreators.tsx");

export function fetchVirtualCurrencyBalance() {
  const self = this;
  const apply = closure_5.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function fetchVirtualCurrencyTotalRedeemed() {
  const self = this;
  const apply = closure_6.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function dispatchVirtualCurrencyRedeemSuccess(arg0) {
  ({ skuId, entitlements } = arg0);
  DispatcherDefault.dispatch({ type: "VIRTUAL_CURRENCY_REDEEM_SUCCESS", skuId, entitlements });
}
export function setBalancePillOverlay(balancePillOverlay) {
  return DispatcherDefault.dispatch({ type: "VIRTUAL_CURRENCY_SET_BALANCE_PILL_OVERLAY", balancePillOverlay });
}
