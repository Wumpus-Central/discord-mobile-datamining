// === Module 8446: FamilyCenterInvoiceUtils ===

// Module 8446 (FamilyCenterInvoiceUtils)
import PremiumConstants from "PremiumConstants" /* 1393 */;
import size from "module_2" /* 2 */;

function getProductId(nextResult) {
  let sku_id = nextResult.subscription_plan_id;
  if (sku_id == null) {
    sku_id = nextResult.sku_id;
  }
  return sku_id;
}
const PREMIUM_PLANS = PremiumConstants.PREMIUM_PLANS;
let result = size.fileFinishedImporting("modules/parent_tools/FamilyCenterInvoiceUtils.tsx");

export function getPrimaryInvoiceItem(invoice_items) {
  if (null != invoice_items) {
    const _Map = Map;
    const map = new Map();
    const iter = invoice_items[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp9 = nextResult;
      let tmp11 = getProductId(nextResult);
      let num2 = map.get(tmp11);
      if (num2 == null) {
        num2 = 0;
      }
      let result = map.set(tmp11, num2 + tmp9.amount);
      continue;
    }
    function getProductTotal(subscription_plan_id) {
      let sku_id = subscription_plan_id.subscription_plan_id;
      if (sku_id == null) {
        sku_id = subscription_plan_id.sku_id;
      }
      let num = map.get(sku_id);
      if (num == null) {
        num = 0;
      }
      return num;
    }
    const found = invoice_items.filter((subscription_plan_id) => {
      if (typeof getProductTotal === "function") {
        let sku_id = subscription_plan_id.subscription_plan_id;
        if (sku_id == null) {
          sku_id = subscription_plan_id.sku_id;
        }
        let num = map.get(sku_id);
        if (num == null) {
          num = 0;
        }
        return num > 0;
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    });
    let found1 = found.find((subscription_plan_id) => set.has(subscription_plan_id.subscription_plan_id));
    if (found1 == null) {
      found1 = map(getProductTotal[1]).maxBy(found, getProductTotal);
      const obj2 = map(getProductTotal[1]);
    }
    if (found1 == null) {
      found1 = invoice_items[0];
    }
    return found1;
  }
}