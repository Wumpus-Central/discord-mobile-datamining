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
  loadId: "formatToPlainString",
  analyticsLocations: null,
  analyticsSourceLocation: null,
  isRedeeming: null,
  isCreatingOrder: null,
  orbRedemptionError: null,
  orbCheckoutErrorMessage: null,
  blockingConstraintReasonCode: "radiogroup",
  orbProductContext: null,
  orbChargeAmount: "handled",
  onRedeemVirtualCurrency: null,
};
obj.loadId = v1.v4();
obj.analyticsLocations = [];
obj.onRedeemVirtualCurrency = function onRedeemVirtualCurrency() {};
const context = noop.createContext(obj);
const result = size.fileFinishedImporting("modules/virtual_currency/checkout/OrbCheckoutModalContext.tsx");

export function useOrbCheckoutModalContextProvider(arg0) {
  ({ skuId, loadId } = arg0);
  ({ onCheckoutSuccess, onSignFailure, order } = arg0);
  const orbProductContext = OrbCheckoutHooks.useOrbProductContext({ skuId, shouldCaptureExceptions: true });
  ({ skuProductLine, skuApplicationId } = orbProductContext);
  const orbCheckoutRedemption = OrbCheckoutHooks.useOrbCheckoutRedemption({
    skuId,
    loadId,
    onCheckoutSuccess,
    onSignFailure,
    order,
  });
  return {
    skuId,
    skuProductLine,
    skuApplicationId,
    loadId,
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
  let flag = children.isCreatingOrder;
  ({ onCheckoutSuccess, onSignFailure } = children);
  if (flag === undefined) {
    flag = false;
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
  let total;
  let blockingConstraintReasonCode;
  let orbCheckoutErrorMessage;
  let orbProductContext = skuId(loadId[4]).useOrbProductContext({ skuId, shouldCaptureExceptions: true });
  ({ skuProductLine, skuApplicationId } = orbProductContext);
  let obj = skuId(loadId[4]);
  const orbCheckoutRedemption = skuId(loadId[4]).useOrbCheckoutRedemption({
    skuId,
    loadId,
    onCheckoutSuccess,
    onSignFailure,
    order,
  });
  ({ onRedeemVirtualCurrency, isRedeeming, orbRedemptionError } = orbCheckoutRedemption);
  items = [order];
  const obj3 = analyticsLocations(() => {
    let fromServer = null;
    if (null != order) {
      fromServer = OrderRecord.createFromServer(tmp);
    }
    return fromServer;
  }, items);
  let invoicePreview = null;
  if (null != obj3) {
    invoicePreview = obj3.getInvoicePreview();
  }
  const items1 = [invoicePreview, skuId];
  const tmp4Result = analyticsLocations(() => {
    let orbPriceAmount = null;
    if (null != invoicePreview) {
      orbPriceAmount = invoicePreview.getInvoicePreviewLineItemUnitPriceForSku(skuId);
    }
    return { orbPriceAmount };
  }, items1);
  orbProductContext = tmp4Result;
  total = null;
  if (null != invoicePreview) {
    total = invoicePreview.total;
  }
  const items2 = [obj3];
  const tmp4Result3 = analyticsLocations(() => {
    blockingConstraintReasonCode = null;
    if (null != obj3) {
      blockingConstraintReasonCode = obj3.getBlockingConstraintReasonCode();
    }
    return blockingConstraintReasonCode;
  }, items2);
  blockingConstraintReasonCode = tmp4Result3;
  const items3 = [orbRedemptionError, createOrderError, tmp4Result3];
  const tmp4Result4 = analyticsLocations(() => {
    let tmp = createOrderError;
    if (createOrderError == null) {
      tmp = orbRedemptionError;
    }
    if (null == tmp) {
      if (null != closure_16) {
        let orbConstraintMessage = OrderConstraintUtils.getOrbConstraintMessage(tmp2);
      }
      return orbConstraintMessage;
    }
    orbConstraintMessage = OrbCheckoutUtils.resolveOrbCheckoutErrorMessage(tmp, closure_16);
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
    total,
    onRedeemVirtualCurrency,
    isRedeeming,
    flag,
    orbRedemptionError,
    tmp4Result4,
    tmp4Result3,
  ];
  let obj2 = skuId(loadId[4]);
  return flag(createOrderError.Provider, {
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
      obj.orbChargeAmount = total;
      obj.onRedeemVirtualCurrency = onRedeemVirtualCurrency;
      obj.isRedeeming = isRedeeming;
      obj.isCreatingOrder = flag;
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
