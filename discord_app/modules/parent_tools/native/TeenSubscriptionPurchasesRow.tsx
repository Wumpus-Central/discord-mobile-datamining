// === Module 17239: TeenSubscriptionPurchasesRow ===

// Module 17239 (TeenSubscriptionPurchasesRow)
import initialize from "initialize" /* 504 */;
import util from "util" /* 1114 */;
import _modDef2900 from "module_2900" /* 2900 */;
import Text_Text from "Text/Text" /* 5855 */;
import TableSwitchRow from "TableSwitchRow" /* 7807 */;
import noop from "module_19" /* 19 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8444 */;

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
    obj2.label = intl.string(_modDef2900.bUeYRf);
    const obj3 = { variant: "body-xs/medium", color: "text-muted", children: null };
    const intl2 = util.intl;
    obj3.children = intl2.string(_modDef2900["v4z/im"]);
    obj2.subLabel = jsx(Text_Text.Text, { variant: "body-xs/medium", color: "text-muted", children: null });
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