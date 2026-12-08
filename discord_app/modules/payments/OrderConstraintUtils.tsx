// discord_app/modules/payments/OrderConstraintUtils.tsx
import util from "../../intl/index.native.tsx";
import _modDef3756 from "../premium/premium_group/PremiumGroup.messages.js";
import PaymentConstants from "PaymentConstants.tsx";
import OrderConstants from "OrderConstants.tsx";
import size from "../../../_runtime/metro/00002__.js";

function isSpendingLimitReasonCode(reason_code) {
  return set.has(reason_code);
}
function isOrderDriftReasonCode(reason_code) {
  return reason_code === ConstraintReasonCode.ORDER_HYDRATION_DRIFT;
}
function getOrderConstraintMessage(reason_code, intl) {
  if (ConstraintReasonCode.SPENDING_LIMIT_REACHED !== reason_code) {
    if (ConstraintReasonCode.SPENDING_LIMIT_WILL_EXCEED !== reason_code) {
      if (ConstraintReasonCode.INSUFFICIENT_ORB_BALANCE === reason_code) {
        const intl7 = util.intl;
        return intl7.string(util.t.keFvXM);
      } else if (ConstraintReasonCode.SKU_ALREADY_OWNED === reason_code) {
        const intl6 = util.intl;
        return intl6.string(util.t.m371Mx);
      } else if (ConstraintReasonCode.BUNDLE_PARTIALLY_OWNED === reason_code) {
        const intl5 = util.intl;
        return intl5.string(util.t.v9oC0p);
      } else if (ConstraintReasonCode.FRACTIONAL_PREMIUM_ACTIVE_MOBILE_SUBSCRIPTION === reason_code) {
        const intl4 = util.intl;
        return intl4.string(util.t.NbveHD);
      } else if (ConstraintReasonCode.FRACTIONAL_PREMIUM_SUBSCRIPTION_GROUP_MEMBER === reason_code) {
        const intl2 = util.intl;
        const obj = { premiumGroupProductName: null };
        const intl3 = util.intl;
        obj.premiumGroupProductName = intl3.string(_modDef3756.aFBQ3d);
        return intl2.formatToPlainString(_modDef3756.Mssjzg, obj);
      } else if (ConstraintReasonCode.EMAIL_VERIFICATION_REQUIRED === reason_code) {
        intl = util.intl;
        return intl.string(util.t["0LgOKH"]);
      } else {
        return intl;
      }
    }
  }
  const intl8 = util.intl;
  return intl8.string(util.t["73Islf"]);
}
const ConstraintReasonCode = OrderConstants.ConstraintReasonCode;
const items = [,];
({ SPENDING_LIMIT_REACHED: arr[0], SPENDING_LIMIT_WILL_EXCEED: arr[1] } = ConstraintReasonCode);
const set = new Set(items);
const items1 = [ConstraintReasonCode.INSUFFICIENT_ORB_BALANCE];
const set1 = new Set(items1);
const items2 = [,];
({ DRAFT: arr3[0], SIGNING_FAILED: arr3[1] } = PaymentConstants.OrderStatus);
const set2 = new Set(items2);
const result = size.fileFinishedImporting("modules/payments/OrderConstraintUtils.tsx");

export { isSpendingLimitReasonCode };
export { isOrderDriftReasonCode };
export function getBlockingConstraintReasonCode(status, unsatisfiedConstraints) {
  if (set2.has(status)) {
    let tmp2 = null;
    const iter = unsatisfiedConstraints[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let reason_code = nextResult.reason_code;
      if (!nextResult.actionable) {
        if (!isOrderDriftReasonCode(reason_code)) {
          if (isSpendingLimitReasonCode(reason_code)) {
            iter.return();
            return reason_code;
          } else {
            let hasItem = null != tmp2;
            if (!hasItem) {
              hasItem = set1.has(reason_code);
            }
            if (!hasItem) {
              tmp2 = reason_code;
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
export { getOrderConstraintMessage };
export function getOrbConstraintMessage(reason_code) {
  const intl = util.intl;
  return getOrderConstraintMessage(reason_code, intl.string(util.t.fqJZ11));
}
