// discord_app/modules/premium/native/handlePremiumPurchase.android.tsx
import _objectWithoutProperties from "../../../../_runtime/metro/00109__objectWithoutProperties.js";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import SubscriptionStore from "../../../stores/billing/SubscriptionStore.tsx";
import IAPStore from "../../../stores/native/IAPStore.android.tsx";

const require = globalThis.__r;

const require = fn;
function validatePurchase() {
  const self = this;
  const apply = closure_15.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_15 = async function _validatePurchase(arg0) {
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
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_2 = tmp3;
          closure_1 = tmp5;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          closure_129_2 = undefined;
          closure_129_3 = undefined;
          closure_129_4 = undefined;
          closure_129_5 = undefined;
          ({
            productId: closure_129_0,
            premiumSubscription: closure_129_1,
            offerId: closure_129_2,
            currency: closure_129_3,
            price: closure_129_4,
            isGift: closure_129_5,
          } = closure_0);
          c5 = 1;
          c6 = 1;
          return { value: "formatToPlainString", done: null };
        }
      } else if (1 === tmp8) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          c4 = 1;
          const HTTP = closure_130_0(closure_130_2[9]).HTTP;
          const request = { url: closure_130_12.GOOGLE_PLAY_VALIDATE_PURCHASE, body: null, rejectWithError: false };
          const obj5 = {
            product_id: closure_129_0,
            offer_id: closure_129_2,
            subscription_id: null,
            currency: null,
            price: null,
            is_gift: null,
          };
          let id;
          if (closure_129_1 != null) {
            id = closure_129_1.id;
          }
          obj5.subscription_id = id;
          obj5.currency = closure_129_3;
          obj5.price = closure_129_4;
          obj5.is_gift = closure_129_5;
          request.body = obj5;
          c5 = 3;
          c6 = 1;
          const obj6 = { value: HTTP.post(request), done: false };
          return obj6;
        }
      } else if (2 === tmp8) {
        c4 = 0;
        closure_129_6 = closure_3;
        const tmp18 = new closure_130_1(closure_130_2[10])(closure_129_6);
        throw tmp18;
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 0;
        c6 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        c4 = 0;
        c6 = 3;
        return { value: "JSON", done: null };
      }
    } catch (tmp25) {
      closure_3 = tmp25;
      if (tmp4 === c4) {
        c6 = tmp2;
        throw tmp25;
      } else {
        c5 = tmp;
      }
    }
  }
};
let closure_3 = ["succeededOnlyFields"];
const setGPlayAnalytics = fn(10332).setGPlayAnalytics;
const Constants = fn(1071);
({ AnalyticEvents: closure_11, Endpoints: closure_12 } = Constants);
const PaymentGateways = fn(1082).PaymentGateways;
const size = fn(2);
let result = size.fileFinishedImporting("modules/premium/native/handlePremiumPurchase.android.tsx");

export function useHandlePremiumPurchase() {
  items = [SubscriptionStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () =>
    premiumTypeSubscription.getPremiumTypeSubscription(),
  );
  _require = stateFromStores;
  let obj = require("initialize");
  const premiumTrialOffer = require("usePremiumTrialOffer").usePremiumTrialOffer();
  let obj2 = require("usePremiumTrialOffer");
  premiumDiscountOffer = require("hooks/usePremiumDiscountOffer").usePremiumDiscountOffer();
  let obj3 = require("hooks/usePremiumDiscountOffer");
  const isEligibleForBogoOffer = require("useIsEligibleForBogoOffer").useIsEligibleForBogoOffer();
  closure_4 = tmp5;
  let id;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  let paymentGatewayPlanId;
  if (stateFromStores != null) {
    paymentGatewayPlanId = stateFromStores.paymentGatewayPlanId;
  }
  let prop;
  if (stateFromStores != null) {
    prop = stateFromStores.paymentGatewaySubscriptionId;
  }
  _require = id(function* (premiumSubscription) {
    if (c9 === 2) {
      c9 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp9 === 3) {
      if (premiumSubscription === 1) {
        throw value;
      } else if (premiumSubscription === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c9 = 2;
        if (0 === c8) {
          if (premiumSubscription === 1) {
            c9 = 3;
            throw value;
          } else if (premiumSubscription === 2) {
            c9 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_5 = tmp4;
            closure_4 = tmp10;
            closure_132_0 = undefined;
            closure_132_1 = undefined;
            closure_132_2 = undefined;
            closure_132_3 = undefined;
            closure_132_4 = undefined;
            closure_132_5 = undefined;
            closure_132_6 = undefined;
            closure_132_7 = undefined;
            closure_132_8 = undefined;
            closure_132_9 = undefined;
            closure_132_10 = undefined;
            closure_132_11 = undefined;
            closure_132_12 = undefined;
            closure_132_13 = undefined;
            ({
              productId: closure_132_0,
              skuId: closure_132_1,
              analyticsLoadId: closure_132_2,
              analyticsLocation: closure_132_3,
              analyticsLocations: closure_132_4,
              analyticsData: closure_132_5,
              isGift,
            } = premiumSubscription);
            if (isGift === undefined) {
              isGift = false;
            }
            closure_132_6 = isGift;
            let flag = premiumSubscription.isOneTimePurchase;
            if (flag === undefined) {
              flag = false;
            }
            closure_132_7 = flag;
            let flag2 = premiumSubscription.allowPlanChange;
            if (flag2 === undefined) {
              flag2 = true;
            }
            closure_132_8 = flag2;
            ({
              applicationId: closure_132_9,
              giftInfoOptions: closure_132_10,
              googleOfferId: closure_132_11,
              onPurchaseComplete: closure_132_12,
              onPurchaseError: closure_132_13,
            } = premiumSubscription);
            let id2;
            let product2;
            closure_132_16 = undefined;
            closure_132_17 = undefined;
            let basePurchaseFlowAnalyticsFields;
            closure_132_19 = undefined;
            let succeededOnlyFields;
            closure_132_21 = undefined;
            closure_132_22 = undefined;
            closure_132_23 = undefined;
            closure_132_24 = undefined;
            c8 = 1;
            c9 = 1;
            return { value: "formatToPlainString", done: null };
          }
        } else {
          if (1 === tmp10) {
            if (premiumSubscription === 1) {
              c9 = 3;
              throw value;
            } else if (premiumSubscription === 2) {
              c9 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              id2 = id.getId();
              product2 = product.getProduct(closure_132_0);
              closure_132_16 = (function getOneTimeOffer(oneTimeOffers, arg1) {
                closure_0 = arg1;
                let tmp = null;
                if (null != arg1) {
                  let found;
                  if (oneTimeOffers != null) {
                    oneTimeOffers = oneTimeOffers.oneTimeOffers;
                    if (oneTimeOffers != null) {
                      found = oneTimeOffers.find((offerId) => offerId.offerId === closure_0);
                    }
                  }
                  if (found == null) {
                    found = null;
                  }
                  tmp = found;
                }
                return tmp;
              })(product2, closure_132_11);
              let price;
              if (closure_132_16 != null) {
                price = closure_132_16.price;
              }
              let price1 = price;
              if (price == null) {
                price1 = undefined;
                if (product2 != null) {
                  price1 = product2.price;
                }
              }
              closure_132_17 = price1;
              const obj7 = {
                isGift: closure_132_6,
                analyticsLoadId: closure_132_2,
                analyticsLocation: closure_132_3,
                analyticsLocations: closure_132_4,
              };
              basePurchaseFlowAnalyticsFields = premiumSubscription(
                premiumDiscountOffer[22],
              ).getBasePurchaseFlowAnalyticsFields(obj7);
              dependencyMap = closure_132_5;
              if (closure_132_5 == null) {
                dependencyMap = {};
              }
              closure_132_19 = dependencyMap;
              succeededOnlyFields = closure_132_19.succeededOnlyFields;
              closure_132_21 = closure_4(closure_132_19, isEligibleForBogoOffer);
              const obj8 = {};
              const merged = Object.assign(basePurchaseFlowAnalyticsFields);
              obj8.subscription_plan_gateway_plan_id = closure_132_0;
              obj8.sku_id = closure_132_1;
              obj8.price = closure_132_17;
              let price2;
              if (product2 != null) {
                price2 = product2.price;
              }
              obj8.regular_price = price2;
              let formatted;
              if (product2 != null) {
                formatted = product2.currencyCode.toLowerCase();
              }
              obj8.currency = formatted;
              obj8.application_id = closure_132_9;
              const merged1 = Object.assign(closure_132_21);
              closure_132_22 = obj8;
              const obj11 = {};
              const merged2 = Object.assign(closure_132_22);
              obj11.succeededOnlyFields = succeededOnlyFields;
              prop(closure_132_0, obj11);
              closure_132_23 = (function getOfferId(arg0, c3, price1, premiumDiscountOfferCandidates, offerIds) {
                offerIds = undefined;
                if (offerIds != null) {
                  offerIds = offerIds.offerIds;
                }
                if (null != offerIds) {
                  if (null != price1) {
                    const trialPaymentGatewayOfferNames =
                      premiumSubscription(8803).getTrialPaymentGatewayOfferNames(price1);
                    let tmp14;
                    if (trialPaymentGatewayOfferNames != null) {
                      tmp14 = trialPaymentGatewayOfferNames[arg0];
                    }
                    return tmp14;
                  } else if (null != premiumDiscountOfferCandidates) {
                    const discountPaymentGatewayOfferNames =
                      premiumSubscription(8803).getDiscountPaymentGatewayOfferNames(premiumDiscountOfferCandidates);
                    let tmp10;
                    if (discountPaymentGatewayOfferNames != null) {
                      tmp10 = discountPaymentGatewayOfferNames[arg0];
                    }
                    return tmp10;
                  }
                }
                let BOGO_OFFER_ID = null;
                if (c3) {
                  BOGO_OFFER_ID = null;
                  if (arg0 === premiumSubscription(8795).ProductIds.PREMIUM_TIER_2_MONTHLY) {
                    BOGO_OFFER_ID = premiumSubscription(8795).BOGO_OFFER_ID;
                  }
                }
                return BOGO_OFFER_ID;
              })(closure_132_0, c3, price1, dependencyMap, product2);
              c7 = 1;
              if (!closure_132_6) {
                if (!closure_132_7) {
                  let tmp115 = closure_4;
                  if (closure_4) {
                    tmp115 = !closure_132_8;
                  }
                  if (tmp115) {
                    if (closure_132_12 != null) {
                      const obj14 = { paymentGateway: constants2.GOOGLE };
                      tmp141(obj14);
                    }
                    c7 = 0;
                  } else {
                    let tmp119 = null != closure_6;
                    if (tmp119) {
                      tmp119 = null != c7;
                    }
                    if (tmp119) {
                      tmp119 = null != closure_5;
                    }
                    if (tmp119) {
                      const obj17 = premiumSubscription(premiumDiscountOffer[26]);
                      let result = obj17.updatePendingDowngrade(closure_132_0, closure_6, c7, closure_5);
                    }
                    const obj15 = { productId: closure_132_0, premiumSubscription, offerId: closure_132_23 };
                    c8 = 6;
                    c9 = 1;
                    const obj16 = { value: validatePurchase(obj15), done: false };
                    return obj16;
                  }
                }
              }
              let tmp145 = closure_132_6;
              if (closure_132_6) {
                tmp145 = null != closure_132_10;
              }
              if (tmp145) {
                let tmp150 = null != premiumTrialOffer(premiumDiscountOffer[23]).giftInfoOptionsCache;
                if (tmp150) {
                  tmp150 = null != premiumTrialOffer(premiumDiscountOffer[23]).giftInfoOptionsCache[closure_132_0];
                }
                if (tmp150) {
                  const giftInfoOptionsCache = premiumTrialOffer(premiumDiscountOffer[23]).giftInfoOptionsCache;
                  delete tmp7[tmp6];
                }
                const obj18 = {};
                const merged3 = Object.assign(closure_132_10);
                premiumTrialOffer(premiumDiscountOffer[23]).giftInfoOptionsCache[closure_132_0] = obj18;
              }
              if (null != closure_132_11) {
                if (null == closure_132_16) {
                  const _Error = Error;
                  const _HermesInternal = HermesInternal;
                  const error = new Error(
                    "Google Play offer " + closure_132_11 + " is unavailable for " + closure_132_0,
                  );
                  throw error;
                }
              }
              closure_132_24 = null;
              if (null != product2) {
                if (null != closure_132_17) {
                  c7 = 2;
                  closure_132_24 = premiumSubscription(premiumDiscountOffer[24]).convertToMinorCurrencyUnits(
                    closure_132_17 / 100,
                    product2.currencyCode,
                  );
                  c7 = 1;
                  const obj22 = premiumSubscription(premiumDiscountOffer[24]);
                }
              }
              const obj19 = {
                productId: closure_132_0,
                premiumSubscription,
                offerId: null,
                currency: null,
                price: null,
                isGift: null,
              };
              let formatted1;
              if (product2 != null) {
                if (product2.currencyCode != null) {
                  formatted1 = str2.toLowerCase();
                }
              }
              obj19.currency = formatted1;
              obj19.price = closure_132_24;
              obj19.isGift = closure_132_6;
              c8 = 4;
              c9 = 1;
              const obj20 = { value: validatePurchase(obj19), done: false };
              return obj20;
            }
          } else if (2 === tmp10) {
            c7 = 0;
            closure_132_26 = closure_6;
            const obj21 = {};
            const merged4 = Object.assign(closure_132_22);
            obj21.payment_gateway = constants2.GOOGLE;
            obj21.error_message = closure_132_26.message;
            premiumTrialOffer(premiumDiscountOffer[27]).track(constants.PAYMENT_FLOW_FAILED, obj21);
            if (closure_132_13 != null) {
              closure_132_13();
            }
            const obj10 = premiumTrialOffer(premiumDiscountOffer[27]);
            const result1 = premiumSubscription(premiumDiscountOffer[25]).captureBillingException(closure_132_26);
            (function showPurchaseErrorModal(message) {
              let billingError = message;
              if (!(message instanceof premiumSubscription(6078).BillingError)) {
                billingError = new premiumSubscription(6078).BillingError(message);
              }
              if (tmpResult.isSpendingLimitError(billingError)) {
                const result = premiumSubscription(10500).showSpendingLimitReachedAlert();
                const tmpResult2 = premiumSubscription(10500);
              } else {
                const intl = premiumSubscription(1114).intl;
                let tmp8 = billingError.code !== premiumSubscription(6080).ErrorCodes.UNKNOWN;
                if (tmp8) {
                  tmp8 = -1 !== billingError.code;
                }
                if (tmp8) {
                  tmp8 = null != billingError.message;
                }
                message = intl.string(premiumSubscription(1114).t.LFFx5G);
                if (tmp8) {
                  message = billingError.message;
                }
                const stringResult = intl.string(premiumSubscription(1114).t.LFFx5G);
                const obj = { title: null, body: null, isDismissable: true };
                const intl2 = premiumSubscription(1114).intl;
                obj.title = intl2.string(premiumSubscription(1114).t["U+H+kd"]);
                obj.body = message;
                price1(5832).show(obj);
                const obj2 = price1(5832);
              }
              tmpResult = premiumSubscription(10500);
            })(closure_132_26);
            if (closure_132_26 instanceof premiumTrialOffer(premiumDiscountOffer[10])) {
              throw closure_132_26;
            }
            const obj12 = premiumSubscription(premiumDiscountOffer[25]);
          } else if (3 === tmp10) {
            c7 = 1;
            closure_132_25 = closure_6;
            const result2 = premiumSubscription(premiumDiscountOffer[25]).captureBillingException(closure_132_25);
            const obj9 = premiumSubscription(premiumDiscountOffer[25]);
          } else if (4 === tmp10) {
            if (premiumSubscription === 1) {
              c9 = 3;
              throw value;
            } else if (premiumSubscription === 2) {
              c7 = 0;
              c9 = 3;
              const obj23 = { value, done: true };
              return obj23;
            } else {
              let offerId;
              if (closure_132_16 != null) {
                offerId = closure_132_16.offerId;
              }
              c3 = offerId;
              if (offerId == null) {
                c3 = null;
              }
              c8 = 5;
              c9 = 1;
              const obj24 = {
                value: premiumSubscription(premiumDiscountOffer[26]).purchase(closure_132_0, id2, c3),
                done: false,
              };
              return obj24;
            }
          } else if (5 === tmp10) {
            if (premiumSubscription === 1) {
              c9 = 3;
              throw value;
            } else if (premiumSubscription === 2) {
              c7 = 0;
              c9 = 3;
              const obj25 = { value, done: true };
              return obj25;
            }
          } else if (6 === tmp10) {
            if (premiumSubscription === 1) {
              c9 = 3;
              throw value;
            } else if (premiumSubscription === 2) {
              c7 = 0;
              c9 = 3;
              const obj26 = { value, done: true };
              return obj26;
            } else {
              let obj2 = premiumSubscription(premiumDiscountOffer[26]);
              c8 = 7;
              c9 = 1;
              const obj27 = { value: obj2.subscribe(closure_132_0, id2, closure_6, c7, closure_132_23), done: false };
              return obj27;
            }
          } else if (premiumSubscription === 1) {
            c9 = 3;
            throw value;
          } else if (premiumSubscription === 2) {
            c7 = 0;
            c9 = 3;
            let obj = { value, done: true };
            return obj;
          }
          c9 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp199) {
        closure_6 = tmp199;
        if (tmp5 === c7) {
          c9 = tmp3;
          throw tmp199;
        } else if (tmp2 === tmp201) {
          c8 = tmp;
        } else {
          c8 = tmp3;
        }
      }
    }
  });
  const items1 = [
    null != stateFromStores,
    paymentGatewayPlanId,
    prop,
    id,
    premiumTrialOffer,
    premiumDiscountOffer,
    stateFromStores,
    isEligibleForBogoOffer,
  ];
  return paymentGatewayPlanId.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items1);
}
