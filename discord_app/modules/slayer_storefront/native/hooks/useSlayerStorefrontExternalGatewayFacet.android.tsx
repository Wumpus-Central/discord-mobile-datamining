// === Module 10554: useSlayerStorefrontExternalGatewayFacet ===

// Module 10554 (useSlayerStorefrontExternalGatewayFacet)
import _mod19 from "module_19" /* 19 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let useMemo = _mod19.useMemo;
let closure_1 = Constants.PriceSetAssignmentPurchaseTypes;
const result = size.fileFinishedImporting("modules/slayer_storefront/native/hooks/useSlayerStorefrontExternalGatewayFacet.android.tsx");

export default function useSlayerStorefrontExternalGatewayFacet(arg0, arg1) {
  useMemo = arg0;
  closure_1 = arg1;
  items = [arg0, arg1];
  return useMemo(() => {
    let tmp2;
    if (googleSkuIds != null) {
      googleSkuIds = googleSkuIds.googleSkuIds;
      if (googleSkuIds != null) {
        tmp2 = googleSkuIds[tmp];
      }
    }
    if (null != tmp2) {
      const obj = { line_items: null };
      const obj2 = { external_product_id: tmp2 };
      items = [obj2];
      obj.line_items = items;
      return obj;
    }
  }, items);
};