// discord_app/modules/parent_tools/native/TeenSubscriptionPurchasesRow.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import util from "../../../intl/index.native.tsx";
import _modDef2881 from "../FamilyCenter.messages.js";
import TableSwitchRow from "../../../design/components/TableRow/native/TableSwitchRow.native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import FamilyCenterStore from "../FamilyCenterStore.tsx";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/parent_tools/native/TeenSubscriptionPurchasesRow.tsx");

export default function TeenSubscriptionPurchasesRow() {
  items = [FamilyCenterStore];
  const stateFromStores = initialize.useStateFromStores(items, () =>
    subscriptionPurchasesAllowed.getSubscriptionPurchasesAllowed(),
  );
  let tmp4 = null;
  if (null != stateFromStores) {
    const obj2 = { label: null, subLabel: null, value: null, disabled: true, onValueChange: null };
    const intl = util.intl;
    obj2.label = intl.string(_modDef2881.bUeYRf);
    const intl2 = util.intl;
    obj2.subLabel = intl2.string(_modDef2881["v4z/im"]);
    obj2.value = stateFromStores;
    obj2.onValueChange = function onValueChange() {};
    tmp4 = jsx(TableSwitchRow.TableSwitchRow, {
      label: null,
      subLabel: null,
      value: null,
      disabled: true,
      onValueChange: null,
    });
  }
  return tmp4;
}
export function useShowTeenSubscriptionPurchasesRow() {
  items = [FamilyCenterStore];
  return initialize.useStateFromStores(
    items,
    () => null != subscriptionPurchasesAllowed.getSubscriptionPurchasesAllowed(),
  );
}
