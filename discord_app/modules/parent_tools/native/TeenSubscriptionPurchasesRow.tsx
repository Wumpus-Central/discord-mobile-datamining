// === Module 16955: TeenSubscriptionPurchasesRow ===

// Module 16955 (TeenSubscriptionPurchasesRow)
import initialize from "initialize" /* 504 */;
import util from "util" /* 1113 */;
import _modDef2881 from "module_2881" /* 2881 */;
import TableSwitchRow from "TableSwitchRow" /* 7711 */;
import noop from "module_19" /* 19 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8341 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/parent_tools/native/TeenSubscriptionPurchasesRow.tsx");

export default function TeenSubscriptionPurchasesRow() {
  items = [FamilyCenterStore];
  const stateFromStores = initialize.useStateFromStores(items, () => subscriptionPurchasesAllowed.getSubscriptionPurchasesAllowed());
  let tmp4 = null;
  if (null != stateFromStores) {
    const obj2 = { label: null, subLabel: null, value: null, disabled: true, onValueChange: null };
    const intl = util.intl;
    obj2.label = intl.string(_modDef2881.bUeYRf);
    const intl2 = util.intl;
    obj2.subLabel = intl2.string(_modDef2881["v4z/im"]);
    obj2.value = stateFromStores;
    obj2.onValueChange = function onValueChange() {

    };
    tmp4 = jsx(TableSwitchRow.TableSwitchRow, { label: null, subLabel: null, value: null, disabled: true, onValueChange: null });
  }
  return tmp4;
};
export function useShowTeenSubscriptionPurchasesRow() {
  items = [FamilyCenterStore];
  return initialize.useStateFromStores(items, () => null != subscriptionPurchasesAllowed.getSubscriptionPurchasesAllowed());
}