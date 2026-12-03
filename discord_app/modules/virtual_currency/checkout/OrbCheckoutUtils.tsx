// discord_app/modules/virtual_currency/checkout/OrbCheckoutUtils.tsx
import CollectiblesShopConstants from "../../collectibles/CollectiblesShopConstants.tsx";
import util from "../../../intl/index.native.tsx";
import BillingError from "../../../errors/BillingError.tsx";
import OrderConstraintUtils from "../../payments/OrderConstraintUtils.tsx";
import payments_OrderActionCreators from "../../payments/OrderActionCreators.tsx";
import Constants from "../../../Constants.tsx";
import size from "../../../../_runtime/metro/00002__.js";

({ CurrencyCodes: c2, MarketingURLs: c3, PriceSetAssignmentPurchaseTypes: closure_4 } = Constants);
const EXTERNAL_PRODUCT_SKU_IDS = CollectiblesShopConstants.EXTERNAL_PRODUCT_SKU_IDS;
const result = size.fileFinishedImporting("modules/virtual_currency/checkout/OrbCheckoutUtils.tsx");

export function getOrbPriceFromPrices(prices, isPremiumResult) {
  if (isPremiumResult) {
    if (null != prices[React4.PREMIUM_TIER_2]) {
      let tmp2 = prices[React4.PREMIUM_TIER_2];
    }
    prices = undefined;
    if (tmp2 != null) {
      const countryPrices = tmp2.countryPrices;
      if (countryPrices != null) {
        prices = countryPrices.prices;
      }
    }
    if (prices == null) {
      prices = [];
    }
    let found = prices.find((currency) => currency.currency === constants.DISCORD_ORB);
    if (found == null) {
      found = null;
    }
    return found;
  }
  tmp2 = prices[React4.DEFAULT];
}
export function getOrbCheckoutDisclaimerMessage(skuId) {
  const intl = util.intl;
  const obj = { buyButtonLabel: null, paidServiceTermURL: null, virtualGoodsURL: null };
  const intl2 = util.intl;
  obj.buyButtonLabel = intl2.string(util.t["zLch/S"]);
  ({ PAID_TERMS: obj.paidServiceTermURL, PAID_TERMS_VIRTUAL_GOODS: obj.virtualGoodsURL } = React3);
  const intl3 = util.intl;
  let stringResult = intl3.string(util.t["Sxed/G"]);
  if (skuId === EXTERNAL_PRODUCT_SKU_IDS.ORB_PROFILE_BADGE) {
    const intl5 = util.intl;
    stringResult = intl5.string(util.t.APcKRo);
  } else if (skuId === tmp5.FRACTIONAL_PREMIUM) {
    const intl4 = util.intl;
    stringResult = intl4.string(util.t.FhJ74j);
  }
  items = [intl.format(util.t["5qdUrO"], obj), " ", stringResult];
  return items;
}
export function getOrbConstraintMessage(reason_code) {
  const intl = util.intl;
  return OrderConstraintUtils.getOrderConstraintMessage(reason_code, intl.string(util.t.fqJZ11));
}
export function resolveOrbCheckoutErrorMessage(orbRedemptionError, reason_code) {
  if (null == orbRedemptionError) {
    return null;
  } else if (orbRedemptionError.code === BillingError.ErrorCodes.BILLING_PURCHASE_BLOCKED_BY_RESTRICTION) {
    return orbRedemptionError.message;
  } else {
    if (orbRedemptionError instanceof payments_OrderActionCreators.OrderSigningFailedWithConstraintsError) {
      let tmp = reason_code;
      if (reason_code == null) {
        let prop = orbRedemptionError.order.unsatisfied_constraints;
        if (prop == null) {
          prop = [];
        }
        const found = prop.find((reason_code) => !OrderConstraintUtils.isOrderDriftReasonCode(reason_code.reason_code));
        reason_code = null;
        if (null != found) {
          reason_code = found.reason_code;
        }
        tmp = reason_code;
      }
      if (null != tmp) {
        const intl6 = util.intl;
        return OrderConstraintUtils.getOrderConstraintMessage(tmp, intl6.string(util.t.fqJZ11));
      }
    }
    if (orbRedemptionError instanceof payments_OrderActionCreators.OrderProcessingPendingError) {
      const intl5 = util.intl;
      let stringResult = intl5.string(util.t["2BmwgV"]);
    } else if (orbRedemptionError.code === BillingError.ErrorCodes.VIRTUAL_CURRENCY_INSUFFICIENT_BALANCE) {
      const intl4 = util.intl;
      stringResult = intl4.string(util.t.keFvXM);
    } else if (orbRedemptionError.code === BillingError.ErrorCodes.ALREADY_PURCHASED) {
      const intl3 = util.intl;
      stringResult = intl3.string(util.t.m371Mx);
    } else if (orbRedemptionError.code === BillingError.ErrorCodes.BILLING_ORDER_NOT_SIGNABLE) {
      const intl2 = util.intl;
      stringResult = intl2.string(util.t.ZHgEG7);
    } else {
      const intl = util.intl;
      stringResult = intl.string(util.t.fqJZ11);
    }
    return stringResult;
  }
}
