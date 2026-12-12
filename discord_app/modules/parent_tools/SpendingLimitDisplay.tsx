// discord_app/modules/parent_tools/SpendingLimitDisplay.tsx
import initialize from "../../../discord_common/js/packages/flux/index.tsx";
import util from "../../intl/index.native.tsx";
import _modDef2881 from "FamilyCenter.messages.js";
import PriceUtils from "../../utils/PriceUtils.tsx";
import utils_PriceUtils from "../../../discord_common/js/shared/utils/PriceUtils.tsx";
import SpendingLimitUtils from "SpendingLimitUtils.tsx";
import FamilyCenterStore from "FamilyCenterStore.tsx";

require = fn;
function getSpendingLimitDisplayState(currency, arg1) {
  if (null == currency) {
    return { kind: "off" };
  } else {
    currency = currency.currency;
    let num = utils_PriceUtils.CurrencyExponents[currency.currency];
    if (num == null) {
      num = 2;
    }
    const amount = currency.amount;
    const tmp7Result = PriceUtils;
    let obj;
    if (amount % 10 ** num === 0) {
      obj = { maximumFractionDigits: 0 };
    }
    const formatRateResult = tmp7Result.formatRate(
      PriceUtils.formatPrice(amount, currency, obj),
      SubscriptionIntervalTypes.MONTH,
      1,
    );
    if (0 === currency.amount) {
      const obj2 = { kind: "blocked", monthlyText: formatRateResult };
      return obj2;
    } else if (arg1 >= currency.amount) {
      const obj3 = { kind: "spent", monthlyText: formatRateResult };
      return obj3;
    } else {
      const diff = currency.amount - arg1;
      if (diff <= 10 * 10 ** tmp2) {
        const obj4 = { kind: "close-to-limit", monthlyText: formatRateResult, remainingText: null };
        const intl = util.intl;
        let obj5;
        if (diff % 10 ** tmp2 === 0) {
          obj5 = { maximumFractionDigits: 0 };
        }
        const obj6 = { amount: PriceUtils.formatPrice(diff, currency, obj5) };
        obj4.remainingText = intl.formatToPlainString(_modDef2881["+Q+bU1"], obj6);
        let obj7 = obj4;
        const tmp7Result4 = PriceUtils;
      } else {
        obj7 = { kind: "on", monthlyText: formatRateResult };
      }
      return obj7;
    }
    const tmp7Result3 = PriceUtils;
  }
}
const SubscriptionIntervalTypes = fn(1391).SubscriptionIntervalTypes;
const size = fn(2);
const result = size.fileFinishedImporting("modules/parent_tools/SpendingLimitDisplay.tsx");

export function useTeenSpendingLimit() {
  items = [FamilyCenterStore];
  return initialize.useStateFromStores(
    items,
    () => {
      spendingLimit = spendingLimit.getSpendingLimit();
      let amount;
      if (spendingLimit != null) {
        amount = spendingLimit.amount;
      }
      let tmp3 = null;
      if (null != amount) {
        const obj = { amount: null, currency: null };
        ({ amount: obj.amount, currency: obj.currency } = spendingLimit);
        tmp3 = obj;
      }
      return tmp3;
    },
    undefined,
    SpendingLimitUtils.spendingLimitEqual,
  );
}
export const CLOSE_TO_LIMIT_THRESHOLD_MAJOR_UNITS = 10;
export { getSpendingLimitDisplayState };
export function useSpendingLimitDisplayState(cap) {
  items = [FamilyCenterStore];
  const stateFromStores = initialize.useStateFromStores(items, () => monthlyPurchases.getMonthlyPurchases());
  let num;
  if (stateFromStores != null) {
    num = stateFromStores.total_amount;
  }
  if (num == null) {
    num = 0;
  }
  return getSpendingLimitDisplayState(cap, num);
}
