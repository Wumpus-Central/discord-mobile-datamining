// discord_app/modules/payments/records/OrderRecord.tsx
import OrderConstraintUtils from "../OrderConstraintUtils.tsx";
import Record from "../../../lib/Record.tsx";
import CheckoutContextRecord from "CheckoutContextRecord.tsx";
import SubscriptionFacetRecord from "SubscriptionFacetRecord.tsx";

require = fn;
const BaseInvoiceRecord = fn(2189).BaseInvoiceRecord;
const PaymentGateways = fn(1082).PaymentGateways;
const items = [,];
({ PAYMENT_SOURCE_INVALID_BILLING_ADDRESS: arr[0], PAYMENT_SOURCE_REQUIRED: arr[1] } = fn(6033).ConstraintReasonCode);
const set = new Set(items);
let BillingFacetRecord;
class BillingFacetRecord extends tmp2 {
  constructor(arg0) {
    tmp = new BillingFacetRecord(new.target, new.target, global);
    ({ paymentGateway: tmp.paymentGateway, paymentSourceId } = global);
    if (paymentSourceId == null) {
      paymentSourceId = null;
    }
    tmp.paymentSourceId = paymentSourceId;
    currency = global.currency;
    if (currency == null) {
      currency = null;
    }
    tmp.currency = currency;
    pricingOption = global.pricingOption;
    if (pricingOption == null) {
      pricingOption = null;
    }
    tmp.pricingOption = pricingOption;
    invoicePreview = global.invoicePreview;
    if (invoicePreview == null) {
      invoicePreview = null;
    }
    tmp.invoicePreview = invoicePreview;
    return tmp;
  }
}
BillingFacetRecord["createFromOrder"] = function createFromOrder(billing_facet) {
  billing_facet = billing_facet.billing_facet;
  let tmp2 = null;
  if (null != billing_facet) {
    ({ payment_gateway, payment_source_id } = billing_facet);
    if (payment_source_id == null) {
      payment_source_id = null;
    }
    let currency = billing_facet.currency;
    if (currency == null) {
      currency = null;
    }
    let pricing_option = billing_facet.pricing_option;
    if (pricing_option == null) {
      pricing_option = null;
    }
    let invoiceFromOrder = BaseInvoiceRecord.createInvoiceFromOrder(billing_facet);
    if (typeof BillingFacetRecord === "function") {
      const tmp12 = new BillingFacetRecord(
        tmp,
        billing_facet,
        BillingFacetRecord,
        new.target,
        payment_gateway,
        payment_source_id,
        currency,
        pricing_option,
        invoiceFromOrder,
      );
      tmp12.paymentGateway = payment_gateway;
      if (payment_source_id == null) {
        payment_source_id = null;
      }
      tmp12.paymentSourceId = payment_source_id;
      if (currency == null) {
        currency = null;
      }
      tmp12.currency = currency;
      if (pricing_option == null) {
        pricing_option = null;
      }
      tmp12.pricingOption = pricing_option;
      if (invoiceFromOrder == null) {
        invoiceFromOrder = null;
      }
      tmp12.invoicePreview = invoiceFromOrder;
      tmp2 = tmp12;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
  return tmp2;
};
Object.defineProperty(BillingFacetRecord.prototype, "fiatCurrency", {
  get: function fiatCurrency() {
    let currency = null;
    if (this.paymentGateway !== PaymentGateways.VIRTUAL_CURRENCY) {
      currency = this.currency;
    }
    return currency;
  },
  set: undefined,
});
let OrderRecord;
class OrderRecord extends tmp2 {
  constructor(arg0) {
    tmp = new OrderRecord(new.target, new.target, global);
    ({ id: tmp.id, status: tmp.status, revision: tmp.revision, orderLineItems } = global);
    if (orderLineItems == null) {
      orderLineItems = [];
    }
    tmp.orderLineItems = orderLineItems;
    billingFacetRecord = global.billingFacetRecord;
    if (billingFacetRecord == null) {
      billingFacetRecord = null;
    }
    tmp.billingFacetRecord = billingFacetRecord;
    externalGatewayFacet = global.externalGatewayFacet;
    if (externalGatewayFacet == null) {
      externalGatewayFacet = null;
    }
    tmp.externalGatewayFacet = externalGatewayFacet;
    giftingFacet = global.giftingFacet;
    if (giftingFacet == null) {
      giftingFacet = null;
    }
    tmp.giftingFacet = giftingFacet;
    subscriptionFacet = global.subscriptionFacet;
    if (subscriptionFacet == null) {
      subscriptionFacet = null;
    }
    tmp.subscriptionFacet = subscriptionFacet;
    promotionsFacet = global.promotionsFacet;
    if (promotionsFacet == null) {
      promotionsFacet = null;
    }
    tmp.promotionsFacet = promotionsFacet;
    prop = global.checkoutContextRecord;
    if (prop == null) {
      prop = null;
    }
    tmp.checkoutContextRecord = prop;
    ({ createdAt: tmp.createdAt, unsatisfiedConstraints } = global);
    if (unsatisfiedConstraints == null) {
      unsatisfiedConstraints = [];
    }
    tmp.unsatisfiedConstraints = unsatisfiedConstraints;
    return tmp;
  }
}
const prototype = OrderRecord.prototype;
OrderRecord["createFromServer"] = function createFromServer(id) {
  const obj = {
    id: id.id,
    status: id.status,
    revision: id.revision,
    orderLineItems: id.order_line_items,
    billingFacetRecord: BillingFacetRecord.createFromOrder(id),
    externalGatewayFacet: null,
    giftingFacet: null,
    checkoutContextRecord: null,
    createdAt: null,
    unsatisfiedConstraints: null,
    subscriptionFacet: null,
    promotionsFacet: null,
  };
  let prop = id.external_gateway_facet;
  if (prop == null) {
    prop = null;
  }
  obj.externalGatewayFacet = prop;
  let gifting_facet = id.gifting_facet;
  if (gifting_facet == null) {
    gifting_facet = null;
  }
  obj.giftingFacet = gifting_facet;
  obj.checkoutContextRecord = CheckoutContextRecord.createFromOrder(id);
  ({ created_at: obj.createdAt, unsatisfied_constraints } = id);
  if (unsatisfied_constraints == null) {
    unsatisfied_constraints = [];
  }
  obj.unsatisfiedConstraints = unsatisfied_constraints;
  obj.subscriptionFacet = SubscriptionFacetRecord.createFromServer(id.subscription_facet);
  let promotions_facet = id.promotions_facet;
  if (promotions_facet == null) {
    promotions_facet = null;
  }
  obj.promotionsFacet = promotions_facet;
  return new OrderRecord(obj);
};
prototype["getInvoicePreview"] = function getInvoicePreview() {
  let invoicePreview = null;
  if (null != this.billingFacetRecord) {
    invoicePreview = this.billingFacetRecord.invoicePreview;
  }
  return invoicePreview;
};
prototype["getGoogleOfferId"] = function getGoogleOfferId() {
  const promotionsFacet = this.promotionsFacet;
  let applied_promotions;
  if (promotionsFacet != null) {
    applied_promotions = promotionsFacet.applied_promotions;
  }
  if (applied_promotions == null) {
    applied_promotions = [];
  }
  const found = applied_promotions.find((google_offer_id) => null != google_offer_id.google_offer_id);
  let google_offer_id;
  if (found != null) {
    google_offer_id = found.google_offer_id;
  }
  if (google_offer_id == null) {
    google_offer_id = null;
  }
  return google_offer_id;
};
prototype["getBlockingConstraint"] = function getBlockingConstraint() {
  return OrderConstraintUtils.getBlockingConstraint(this.status, this.unsatisfiedConstraints);
};
prototype["getBlockingConstraintMessage"] = function getBlockingConstraintMessage(intl) {
  const blockingConstraint = this.getBlockingConstraint();
  let orderConstraintMessage = null;
  if (null != blockingConstraint) {
    orderConstraintMessage = OrderConstraintUtils.getOrderConstraintMessage(blockingConstraint, intl);
  }
  return orderConstraintMessage;
};
prototype["getMissingPreviewReasonCode"] = function getMissingPreviewReasonCode() {
  for (const item10007 of tmp) {
    let reason_code = item10007.reason_code;
    if (set.has(reason_code)) {
      obj.return();
      return reason_code;
    }
  }
  return null;
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/payments/records/OrderRecord.tsx");

export default OrderRecord;
export { BillingFacetRecord };
