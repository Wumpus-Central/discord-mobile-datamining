// discord_app/modules/virtual_currency/hooks/useRedeemVirtualCurrency.tsx
import util from "../../../intl/index.native.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";

const require = globalThis.__r;

require = fn;
const noop = fn(19);
({ useState: closure_4, useEffect: hasOwnProperty, useCallback: closure_6 } = noop);
const size = fn(2);
let result = size.fileFinishedImporting("modules/virtual_currency/hooks/useRedeemVirtualCurrency.tsx");

export function useRedeemVirtualCurrency(arg0) {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  _require = undefined;
  entitlements = undefined;
  asyncGeneratorStep = undefined;
  _slicedToArray = undefined;
  let error;
  let signOrder;
  let _reportError;
  let onSetIsSubmitting;
  closure_8 = undefined;
  [tmp2, closure_0] = error("");
  [entitlements, asyncGeneratorStep] = error([]);
  const isSubmitting = _slicedToArray(error(false), 2);
  _slicedToArray = isSubmitting[1];
  let order = obj.order;
  if (order == null) {
    order = null;
  }
  const tmp = _slicedToArray(error(""), 2);
  const orderSigning = require("useOrderSigning").useOrderSigning({
    order,
    errorSource: "orb_redeem_orders_api",
    onSignFailure: obj.onSignFailure,
  });
  error = orderSigning.error;
  signOrder = orderSigning.signOrder;
  _reportError = orderSigning.reportError;
  onSetIsSubmitting = obj.onSetIsSubmitting;
  items = [onSetIsSubmitting];
  const tmp8 = _reportError((arg0) => {
    closure_3(arg0);
    if (null != onSetIsSubmitting) {
      onSetIsSubmitting(arg0);
    }
  }, items);
  closure_8 = tmp8;
  _require = asyncGeneratorStep(async (skuId, loadId, arg2) => {
    closure_2 = arg2;
    c7 = 0;
    c8 = 0;
    c6 = 0;
    return (async (arg0, value, arg2) => {
      if (v3 === 2) {
        v3 = 3;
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
          v3 = 2;
          if (0 === c7) {
            if (arg0 === 1) {
              v3 = 3;
              throw value;
            } else if (arg0 === 2) {
              v3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_4 = tmp4;
              closure_3 = tmp8;
              closure_131_0 = skuId;
              closure_131_1 = loadId;
              closure_131_2 = closure_2;
              closure_131_3 = undefined;
              closure_131_4 = undefined;
              v3(true);
              const obj4 = { loadId, errorExtra: null };
              const obj6 = { skuId, loadId };
              obj4.errorExtra = obj6;
              c7 = 1;
              v3 = 1;
              const obj7 = { value: tmp58(obj4), done: false };
              return obj7;
            }
          } else {
            if (1 === tmp8) {
              if (arg0 === 1) {
                v3 = 3;
                throw value;
              } else if (arg0 === 2) {
                v3 = 3;
                const obj8 = { value, done: true };
                return obj8;
              } else {
                closure_131_3 = value;
                if ("signed" === closure_131_3.type) {
                  v0 = 2;
                  c7 = 4;
                  v3 = 1;
                  const obj9 = {
                    value: skuId(entitlements[4]).fetchOrderEntitlementsWithRetry(closure_131_3.order.id),
                    done: false,
                  };
                  return obj9;
                } else {
                  v3(false);
                  v3 = 3;
                }
              }
            } else if (2 !== tmp8) {
              if (3 === tmp8) {
                v0 = 1;
                const obj10 = { skuId: closure_131_0, loadId: closure_131_1, orderId: closure_131_3.order.id };
                v0(tmp58, obj10);
              } else if (arg0 === 1) {
                v3 = 3;
                throw value;
              } else if (arg0 === 2) {
                v0 = 0;
                v3(false);
                v3 = 3;
                const obj11 = { value, done: true };
                return obj11;
              } else {
                closure_131_4 = value;
                if (0 === closure_131_4.length) {
                  const orderProcessingPendingError = new skuId(entitlements[4]).OrderProcessingPendingError();
                  throw orderProcessingPendingError;
                } else {
                  closure_2(closure_131_4);
                  const obj12 = { skuId: closure_131_0, entitlements: closure_131_4 };
                  const result = skuId(entitlements[5]).dispatchVirtualCurrencyRedeemSuccess(obj12);
                  if (closure_131_2 != null) {
                    tmp19(closure_131_4);
                  }
                  v0 = 1;
                  const obj = skuId(entitlements[5]);
                }
              }
              v0 = 0;
              v3(false);
            }
            v0 = 0;
            v3(false);
            throw tmp58;
          }
        } catch (tmp58) {
          if (tmp5 === v0) {
            v3 = tmp3;
            throw tmp58;
          } else if (tmp2 === tmp60) {
            c7 = tmp;
          } else {
            c7 = tmp3;
          }
        }
      }
    })();
  });
  const items1 = [signOrder, _reportError, tmp8];
  const items2 = [entitlements, error];
  const redeemVirtualCurrency = _reportError(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items1);
  signOrder(() => {
    if (null == error) {
      if (null != entitlements) {
        if (entitlements.length > 0) {
          const mapped = entitlements.map((sku) => {
            sku = sku.sku;
            let name;
            if (sku != null) {
              name = sku.name;
            }
            return name;
          });
          const intl2 = util.intl;
          let str2 = "SKUs";
          if (1 === mapped.length) {
            str2 = "SKU";
          }
          const joined = mapped.join(", ");
          let str4 = "IDs";
          if (1 === entitlements.length) {
            str4 = "ID";
          }
          const obj2 = { amountDescription: "1 orb", redeemedItemDescription: null };
          const mapped1 = entitlements.map((id) => id.id);
          const _HermesInternal = HermesInternal;
          obj2.redeemedItemDescription =
            "" + str2 + ": " + joined + ". Entitlement " + str4 + ": " + mapped1.join(", ");
          closure_0(intl2.format(util.t.JxNFav, obj2));
        }
      }
      closure_0("");
    } else {
      const intl = util.intl;
      const obj = { amount: "1 orb", errorMessage: tmp.message };
      closure_0(intl.format(util.t["7gHWrd"], obj));
    }
  }, items2);
  return { entitlements, error, isSubmitting: isSubmitting[0], responseMessage, redeemVirtualCurrency };
}
