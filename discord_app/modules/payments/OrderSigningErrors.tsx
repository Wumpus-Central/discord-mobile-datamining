// === Module 6200: OrderSigningErrors ===

// Module 6200 (OrderSigningErrors)
import BillingErrorDefault from "BillingError" /* 6078 */;
import PaymentConstants from "PaymentConstants" /* 6149 */;
import OrderConstants from "OrderConstants" /* 6194 */;
import OrderConstraintUtils from "OrderConstraintUtils" /* 6196 */;
import size from "module_2" /* 2 */;

const ConstraintReasonCode = OrderConstants.ConstraintReasonCode;
const OrderClientErrorCode = PaymentConstants.OrderClientErrorCode;
const result = size.fileFinishedImporting("modules/payments/OrderSigningErrors.tsx");

export function getOrderSigningError(body2) {
  const prop = body2.unsatisfied_constraints;
  let found;
  if (prop != null) {
    found = prop.find((reason_code) => reason_code.reason_code === constants.PURCHASE_RESTRICTED);
  }
  if (null != found) {
    let str = found.message;
    if (str == null) {
      str = "";
    }
    const tmp10 = BillingErrorDefault;
    let BILLING_PURCHASE_BLOCKED_BY_RESTRICTION = OrderConstraintUtils.getPurchaseRestrictionConsentErrorCode(found);
    if (BILLING_PURCHASE_BLOCKED_BY_RESTRICTION == null) {
      BILLING_PURCHASE_BLOCKED_BY_RESTRICTION = BillingErrorDefault.ErrorCodes.BILLING_PURCHASE_BLOCKED_BY_RESTRICTION;
    }
    const tmp102 = new tmp10(str, BILLING_PURCHASE_BLOCKED_BY_RESTRICTION);
    return tmp102;
  } else {
    const error = body2.error;
    let tmp2 = null;
    if (null != error) {
      tmp2 = null;
      if (error.code !== OrderClientErrorCode.UNKNOWN_ERROR_CODE) {
        tmp2 = new BillingErrorDefault(error.message, error.billing_error_code);
      }
    }
    return tmp2;
  }
}