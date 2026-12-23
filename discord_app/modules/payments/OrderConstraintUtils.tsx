// discord_app/modules/payments/OrderConstraintUtils.tsx
import util from "../../intl/index.native.tsx";
import _modDef3909 from "../premium/premium_group/PremiumGroup.messages.js";
import BillingError from "../../errors/BillingError.tsx";
import OrderConstants from "OrderConstants.tsx";
import PaymentConstants from "PaymentConstants.tsx";
import size from "../../../_runtime/metro/00002__.js";

function isSpendingLimitReasonCode(reason_code) {
  return set.has(reason_code);
}
function isOrderDriftReasonCode(reason_code) {
  return reason_code === ConstraintReasonCode.ORDER_HYDRATION_DRIFT;
}
const ConstraintReasonCode = OrderConstants.ConstraintReasonCode;
({ ItemPurchaseType: closure_4, OrderStatus } = PaymentConstants);
const items = [,];
({ SPENDING_LIMIT_REACHED: arr[0], SPENDING_LIMIT_WILL_EXCEED: arr[1] } = ConstraintReasonCode);
const set = new Set(items);
const items1 = [ConstraintReasonCode.INSUFFICIENT_ORB_BALANCE];
const set1 = new Set(items1);
const items2 = [
  BillingError.ErrorCodes.BILLING_PURCHASE_BLOCKED_LINK_FAMILY_CENTER,
  BillingError.ErrorCodes.BILLING_PURCHASE_BLOCKED_PARENT_CONSENT_REQUIRED,
  BillingError.ErrorCodes.BILLING_PURCHASE_BLOCKED_PARENT_CONSENT_REQUIRED_REGULATED,
  BillingError.ErrorCodes.BILLING_PURCHASE_BLOCKED_VERIFY_AGE,
  BillingError.ErrorCodes.BILLING_PURCHASE_BLOCKED_FAMILY_CENTER_UNAVAILABLE,
];
const set2 = new Set(items2);
const items3 = [,];
({ DRAFT: arr4[0], SIGNING_FAILED: arr4[1] } = OrderStatus);
const set3 = new Set(items3);
const result = size.fileFinishedImporting("modules/payments/OrderConstraintUtils.tsx");

export { isSpendingLimitReasonCode };
export { isOrderDriftReasonCode };
export function hasSubscriptionLineItem(arr) {
  return arr.some((purchase_type) => purchase_type.purchase_type === constants.SUBSCRIPTION);
}
export function getPurchaseRestrictionConsentErrorCode(found) {
  let billing_error_code = null;
  if (null != found) {
    billing_error_code = null;
    if (found.reason_code === ConstraintReasonCode.PURCHASE_RESTRICTED) {
      billing_error_code = null;
      if (null != found.billing_error_code) {
        billing_error_code = null;
        if (set2.has(found.billing_error_code)) {
          billing_error_code = found.billing_error_code;
        }
      }
    }
  }
  return billing_error_code;
}
export function getBlockingConstraint(status, unsatisfiedConstraints) {
  if (set3.has(status)) {
    let tmp2 = null;
    const iter = unsatisfiedConstraints[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let reason_code = nextResult.reason_code;
      if (!nextResult.actionable) {
        if (!isOrderDriftReasonCode(reason_code)) {
          if (isSpendingLimitReasonCode(reason_code)) {
            iter.return();
            return tmp7;
          } else {
            let hasItem = null != tmp2;
            if (!hasItem) {
              hasItem = set1.has(reason_code);
            }
            if (!hasItem) {
              tmp2 = nextResult;
            }
          }
        }
      }
      continue;
    }
    return tmp2;
  } else {
    return null;
  }
}
export function getOrderConstraintMessage(blockingConstraint) {
  let stringResult = fallbackMessage;
  if (fallbackMessage === undefined) {
    const intl = util.intl;
    stringResult = intl.string(util.t["5mlOCW"]);
  }
  let tmp4 = null;
  if (typeof blockingConstraint !== "number") {
    tmp4 = blockingConstraint;
  }
  let reason_code = blockingConstraint;
  if (typeof blockingConstraint !== "number") {
    reason_code = blockingConstraint.reason_code;
  }
  if (ConstraintReasonCode.SPENDING_LIMIT_REACHED !== reason_code) {
    if (ConstraintReasonCode.SPENDING_LIMIT_WILL_EXCEED !== reason_code) {
      if (ConstraintReasonCode.INSUFFICIENT_ORB_BALANCE === reason_code) {
        const intl8 = util.intl;
        return intl8.string(util.t.keFvXM);
      } else if (ConstraintReasonCode.SKU_ALREADY_OWNED === reason_code) {
        const intl7 = util.intl;
        return intl7.string(util.t.m371Mx);
      } else if (ConstraintReasonCode.BUNDLE_PARTIALLY_OWNED === reason_code) {
        const intl6 = util.intl;
        return intl6.string(util.t.v9oC0p);
      } else if (ConstraintReasonCode.FRACTIONAL_PREMIUM_ACTIVE_MOBILE_SUBSCRIPTION === reason_code) {
        const intl5 = util.intl;
        return intl5.string(util.t.NbveHD);
      } else if (ConstraintReasonCode.FRACTIONAL_PREMIUM_SUBSCRIPTION_GROUP_MEMBER === reason_code) {
        const intl3 = util.intl;
        const obj = { premiumGroupProductName: null };
        const intl4 = util.intl;
        obj.premiumGroupProductName = intl4.string(_modDef3909.aFBQ3d);
        return intl3.formatToPlainString(_modDef3909.Mssjzg, obj);
      } else if (ConstraintReasonCode.EMAIL_VERIFICATION_REQUIRED === reason_code) {
        const intl2 = util.intl;
        return intl2.string(util.t["0LgOKH"]);
      } else {
        let message = stringResult;
        if (null != tmp4) {
          message = stringResult;
          if (null != tmp4.message) {
            message = tmp4.message;
          }
        }
        return message;
      }
    }
  }
  const intl9 = util.intl;
  return intl9.string(util.t["73Islf"]);
}
