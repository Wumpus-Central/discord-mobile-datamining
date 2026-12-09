// === Module 16796: SpendingLimitUtils ===

// Module 16796 (SpendingLimitUtils)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/SpendingLimitUtils.tsx");

export function spendingLimitEqual(amount, amount2) {
  let tmp = null == amount && null == amount2;
  if (!tmp) {
    let tmp2 = null != amount && null != amount2;
    if (tmp2) {
      tmp2 = amount.amount === amount2.amount && amount.currency === amount2.currency;
      const tmp3 = amount.amount === amount2.amount && amount.currency === amount2.currency;
    }
    tmp = tmp2;
  }
  return tmp;
}
export function getNextRenewalDateLabel() {
  const date = new Date();
  const uTCFullYear = date.getUTCFullYear();
  const dateTimeFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "short", timeZone: "UTC" });
  return dateTimeFormat.format(new Date(Date.UTC(uTCFullYear, date.getUTCMonth() + 1, 1)));
}
export function getCurrencySymbol(formatted) {
  try {
    const _Intl = Intl;
    const obj = { style: "currency", currency: formatted.toUpperCase() };
    formatted = undefined;
    const numberFormat = new Intl.NumberFormat(undefined, obj);
    const iter = numberFormat.formatToParts(0).find((type) => "currency" === type.type);
    if (iter != null) {
      formatted = iter.value;
    }
    if (formatted == null) {
      formatted = formatted.toUpperCase();
    }
    return formatted;
  } catch (err) {
    return str.toUpperCase();
  }
}
export function sanitizeAmountInput(str) {
  return str.replace(/[^0-9]/g, "");
}
export function getPendingCapAmount(arg0, amount, arg2) {
  if (null == arg0) {
    return amount;
  } else {
    const _parseFloat = parseFloat;
    const parsed = parseFloat(arg0);
    const _Number = Number;
    let rounded = null;
    if (!Number.isNaN(parsed)) {
      const _Math = Math;
      rounded = Math.round(parsed * 10 ** arg2);
    }
    return rounded;
  }
}