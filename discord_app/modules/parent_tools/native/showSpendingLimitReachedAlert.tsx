// === Module 10379: showSpendingLimitReachedAlert ===

// Module 10379 (showSpendingLimitReachedAlert)
import _modDef2889 from "module_2889" /* 2889 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5739 */;
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 5984 */;
import BillingError from "BillingError" /* 5986 */;
import LayerActionCreators from "LayerActionCreators" /* 8469 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10380 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/native/showSpendingLimitReachedAlert.tsx");

export function isSpendingLimitError(billingError) {
  let tmp3 = billingError instanceof V6OrEarlierAPIError.BillingError;
  if (tmp3) {
    let tmp4 = billingError.code === BillingError.ErrorCodes.BILLING_SPENDING_LIMIT_REACHED;
    if (!tmp4) {
      tmp4 = billingError.code === BillingError.ErrorCodes.BILLING_SPENDING_LIMIT_WILL_EXCEED;
    }
    tmp3 = tmp4;
  }
  return tmp3;
}
export function showSpendingLimitReachedAlert() {
  activeLinkUserIds = activeLinkUserIds(8418).getActiveLinkUserIds();
  const obj = activeLinkUserIds(8418);
  const obj3 = { title: null, body: null, isDismissable: true };
  let intl = activeLinkUserIds(1114).intl;
  obj3.title = intl.string(activeLinkUserIds(1114).t.QJKKrT);
  const intl2 = activeLinkUserIds(1114).intl;
  obj3.body = intl2.string(activeLinkUserIds(1114).t["73Islf"]);
  if (activeLinkUserIds.length > 0) {
    const obj4 = { confirmText: null, onConfirm: null, cancelText: null };
    const intl3 = tmp(1114).intl;
    obj4.confirmText = intl3.string(tmp(1114).t.GF9RCX);
    obj4.onConfirm = function onConfirm() {
      return openLinkedUsersChannelDefault(activeLinkUserIds, LayerActionCreators.popLayer, () => {
        const intl = activeLinkUserIds(1114).intl;
        return activeLinkUserIds(6021).presentFailedToast(intl.formatToPlainString(_modDef2889.D1BwNC, { count: length.length }));
      });
    };
    const intl4 = tmp(1114).intl;
    obj4.cancelText = intl4.string(tmp(1114).t.L5eIZ2);
    let obj5 = obj4;
  } else {
    obj5 = {};
  }
  const merged = Object.assign(obj5);
  actions_AlertActionCreatorsDefault.show(obj3);
}