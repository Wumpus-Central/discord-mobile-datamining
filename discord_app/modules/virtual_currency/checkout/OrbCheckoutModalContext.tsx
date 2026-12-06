// discord_app/modules/virtual_currency/checkout/OrbCheckoutModalContext.tsx
import jsxProd from "../../../../_runtime/react/00021_jsxProd.js";
import OrderConstraintUtils from "../../payments/OrderConstraintUtils.tsx";
import OrbCheckoutUtils from "OrbCheckoutUtils.tsx";
import OrbCheckoutHooks from "OrbCheckoutHooks.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import OrderRecord from "../../payments/records/OrderRecord.tsx";
import v1 from "../../../../_runtime/01271_v1.js";
import size from "../../../../_runtime/metro/00002__.js";

({ useContext: c2, useMemo: c3 } = noop);
const jsx = jsxProd.jsx;
let obj = {
  skuId: "123",
  skuProductLine: null,
  skuApplicationId: "isArray",
  loadId: "String",
  analyticsLocations: null,
  analyticsSourceLocation: null,
  isRedeeming: null,
  isCreatingOrder: null,
  orbRedemptionError: null,
  orbCheckoutErrorMessage: false,
  blockingConstraintReasonCode: null,
  orbProductContext: "extend",
  orbChargeAmount: null,
  isOrdersCheckout: null,
  onRedeemVirtualCurrency: "2026-11-mobile-orb-redemption-thru-orders",
};
obj.loadId = v1.v4();
obj.analyticsLocations = [];
obj.onRedeemVirtualCurrency = function onRedeemVirtualCurrency() {};
const context = noop.createContext(obj);
const result = size.fileFinishedImporting("modules/virtual_currency/checkout/OrbCheckoutModalContext.tsx");

export function useOrbCheckoutModalContextProvider(arg0) {
  ({ skuId, loadId, isOrdersCheckout } = arg0);
  ({ onCheckoutSuccess, onSignFailure, order } = arg0);
  if (isOrdersCheckout === undefined) {
    isOrdersCheckout = false;
  }
  const orbProductContext1 = OrbCheckoutHooks.useOrbProductContext({ skuId, shouldCaptureExceptions: true });
  ({ orbProductContext, skuProductLine, skuApplicationId } = orbProductContext1);
  const orbCheckoutRedemption = OrbCheckoutHooks.useOrbCheckoutRedemption({
    skuId,
    loadId,
    useOrdersAPI: isOrdersCheckout,
    onCheckoutSuccess,
    onSignFailure,
    order,
  });
  return {
    skuId,
    skuProductLine,
    skuApplicationId,
    loadId,
    orbProductContext,
    onRedeemVirtualCurrency: orbCheckoutRedemption.onRedeemVirtualCurrency,
    isRedeeming: orbCheckoutRedemption.isRedeeming,
    orbRedemptionError: orbCheckoutRedemption.orbRedemptionError,
  };
}
export function OrbCheckoutModalContextProvider(children) {
  const skuId = children.skuId;
  const loadId = children.loadId;
  const analyticsSourceLocation = children.analyticsSourceLocation;
  const analyticsLocations = children.analyticsLocations;
  const order = children.order;
  let flag = children.isOrdersCheckout;
  ({ onCheckoutSuccess, onSignFailure } = children);
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = children.isCreatingOrder;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let createOrderError = children.createOrderError;
  if (createOrderError === undefined) {
    createOrderError = null;
  }
  onRedeemVirtualCurrency = undefined;
  isRedeeming = undefined;
  orbRedemptionError = undefined;
  skuProductLine = undefined;
  skuApplicationId = undefined;
  let obj3;
  let invoicePreview;
  orbProductContext = undefined;
  let orbPriceAmount;
  let blockingConstraintReasonCode;
  let orbCheckoutErrorMessage;
  let flag3 = flag;
  if (flag === undefined) {
    flag3 = false;
  }
  const orbProductContext1 = skuId(loadId[4]).useOrbProductContext({ skuId, shouldCaptureExceptions: true });
  ({ orbProductContext, skuProductLine, skuApplicationId } = orbProductContext1);
  let obj = skuId(loadId[4]);
  const orbCheckoutRedemption = skuId(loadId[4]).useOrbCheckoutRedemption({
    skuId,
    loadId,
    useOrdersAPI: flag3,
    onCheckoutSuccess,
    onSignFailure,
    order,
  });
  ({ onRedeemVirtualCurrency, isRedeeming, orbRedemptionError } = orbCheckoutRedemption);
  items = [order];
  obj3 = analyticsLocations(() => {
    let fromServer = null;
    if (null != order) {
      fromServer = OrderRecord.createFromServer(tmp);
    }
    return fromServer;
  }, items);
  invoicePreview = null;
  if (null != obj3) {
    invoicePreview = obj3.getInvoicePreview();
  }
  const items1 = [flag, orbProductContext, invoicePreview, skuId];
  const tmp4Result = analyticsLocations(() => {
    if (flag) {
      let invoicePreviewLineItemUnitPriceForSku = null;
      if (null != invoicePreview) {
        invoicePreviewLineItemUnitPriceForSku = invoicePreview.getInvoicePreviewLineItemUnitPriceForSku(skuId);
      }
      const obj2 = { orbPriceAmount: invoicePreviewLineItemUnitPriceForSku };
      let tmp = obj2;
    } else {
      tmp = orbProductContext;
    }
    return tmp;
  }, items1);
  orbProductContext = tmp4Result;
  orbPriceAmount = null;
  if (flag) {
    let total = null;
    if (null != invoicePreview) {
      total = invoicePreview.total;
    }
    orbPriceAmount = total;
    let tmp7 = total;
  } else {
    tmp7 = null;
    if (null != orbProductContext) {
      orbPriceAmount = orbProductContext.orbPriceAmount;
      tmp7 = orbPriceAmount;
    }
  }
  const items2 = [flag, obj3];
  const tmp4Result3 = analyticsLocations(() => {
    let tmp = null;
    if (flag) {
      blockingConstraintReasonCode = undefined;
      if (obj3 != null) {
        blockingConstraintReasonCode = obj3.getBlockingConstraintReasonCode();
      }
      if (blockingConstraintReasonCode == null) {
        blockingConstraintReasonCode = null;
      }
      tmp = blockingConstraintReasonCode;
    }
    return tmp;
  }, items2);
  blockingConstraintReasonCode = tmp4Result3;
  const items3 = [flag, orbRedemptionError, createOrderError, tmp4Result3];
  const tmp4Result4 = analyticsLocations(() => {
    if (flag) {
      let tmp2 = createOrderError;
      if (createOrderError == null) {
        tmp2 = orbRedemptionError;
      }
      if (null == tmp2) {
        if (null != closure_18) {
          let orbConstraintMessage = OrderConstraintUtils.getOrbConstraintMessage(tmp4);
        }
        return orbConstraintMessage;
      }
      orbConstraintMessage = OrbCheckoutUtils.resolveOrbCheckoutErrorMessage(tmp2, closure_18);
    } else {
      let message = null;
      if (null != orbRedemptionError) {
        message = orbRedemptionError.message;
      }
      return message;
    }
  }, items3);
  orbCheckoutErrorMessage = tmp4Result4;
  const items4 = [
    skuId,
    skuProductLine,
    skuApplicationId,
    loadId,
    analyticsLocations,
    analyticsSourceLocation,
    tmp4Result,
    tmp7,
    flag,
    onRedeemVirtualCurrency,
    isRedeeming,
    flag2,
    orbRedemptionError,
    tmp4Result4,
    tmp4Result3,
  ];
  let obj2 = skuId(loadId[4]);
  return flag(flag2.Provider, {
    value: analyticsLocations(() => {
      const obj = {
        skuId,
        skuProductLine,
        skuApplicationId,
        loadId,
        analyticsLocations: null,
        analyticsSourceLocation: null,
        orbProductContext: null,
        orbChargeAmount: null,
        isOrdersCheckout: null,
        onRedeemVirtualCurrency: null,
        isRedeeming: null,
        isCreatingOrder: null,
        orbRedemptionError: null,
        orbCheckoutErrorMessage: null,
        blockingConstraintReasonCode: null,
      };
      items = analyticsLocations;
      if (analyticsLocations == null) {
        items = [];
      }
      obj.analyticsLocations = items;
      obj.analyticsSourceLocation = analyticsSourceLocation;
      obj.orbProductContext = orbProductContext;
      obj.orbChargeAmount = orbPriceAmount;
      obj.isOrdersCheckout = flag;
      obj.onRedeemVirtualCurrency = onRedeemVirtualCurrency;
      obj.isRedeeming = isRedeeming;
      obj.isCreatingOrder = flag2;
      obj.orbRedemptionError = orbRedemptionError;
      obj.orbCheckoutErrorMessage = orbCheckoutErrorMessage;
      obj.blockingConstraintReasonCode = blockingConstraintReasonCode;
      return obj;
    }, items4),
    children: children.children,
  });
}
export function useOrbCheckoutModalContext() {
  return React2(closure_6);
}
