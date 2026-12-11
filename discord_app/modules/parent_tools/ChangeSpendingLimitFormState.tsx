// discord_app/modules/parent_tools/ChangeSpendingLimitFormState.tsx
import SpendingLimitUtils from "SpendingLimitUtils.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import noop from "../../../_runtime/metro/00019__.js";
import FamilyCenterStore from "FamilyCenterStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/parent_tools/ChangeSpendingLimitFormState.tsx");

export function useChangeSpendingLimitFormState(teenId, closeChangeSpendingLimitModal) {
  _require = teenId;
  importDefault = closeChangeSpendingLimitModal;
  let ParentalControlledSpendingLimit = require("ParentalControlledUserSettings").ParentalControlledSpendingLimit;
  const controlledSetting = ParentalControlledSpendingLimit.useControlledSetting(teenId);
  items = [closure_6];
  const stateFromStores = require("initialize").useStateFromStores(items, () => closure_6.getSpendingLimit());
  let obj = require("initialize");
  const items1 = [closure_6];
  const stateFromStores1 = require("initialize").useStateFromStores(items1, () => {
    const monthlyPurchases = closure_6.getMonthlyPurchases();
    let total_amount;
    if (monthlyPurchases != null) {
      total_amount = monthlyPurchases.total_amount;
    }
    if (total_amount == null) {
      total_amount = null;
    }
    return total_amount;
  });
  let str;
  if (controlledSetting != null) {
    str = controlledSetting.currency;
  }
  if (str == null) {
    let currency;
    if (stateFromStores != null) {
      currency = stateFromStores.currency;
    }
    str = currency;
  }
  if (str == null) {
    str = "usd";
  }
  formatted = str.toLowerCase();
  let num = tmp(tmp2[6]).CurrencyExponents[formatted];
  if (num == null) {
    num = 2;
  }
  const items2 = [formatted];
  const memo = noop.useMemo(() => SpendingLimitUtils.getCurrencySymbol(formatted), items2);
  const memo1 = noop.useMemo(tmp(tmp2[7]).getNextRenewalDateLabel, []);
  asyncGeneratorStep = noop.useRef(false);
  const tmp10 = require("useLoadTeenSettings")(teenId, () => {
    closure_3.current = true;
    closeChangeSpendingLimitModal();
  });
  const effect = noop.useEffect(
    () => () => {
      if (ref.current) {
        const result = closure_1(formatted[9]).showTeenSettingsLoadErrorToast();
        const obj = closure_1(formatted[9]);
      }
    },
    [],
  );
  let obj2 = require("initialize");
  [tmp14, _slicedToArray] = noop.useState(null);
  let tmp15 = tmp14;
  if (tmp14 == null) {
    let str2 = "";
    if (null != controlledSetting) {
      const _String = String;
      const _Math = Math;
      str2 = String(Math.trunc(controlledSetting.amount / 10 ** num));
    }
    tmp15 = str2;
  }
  let tmp19 = "" === tmp15;
  const callback = obj3.useCallback((arg0) => _slicedToArray(SpendingLimitUtils.sanitizeAmountInput(arg0)), []);
  if (tmp19) {
    tmp19 = null != controlledSetting;
  }
  noop = tmp19;
  const parsed = parseFloat(tmp15);
  const isNaNResult = Number.isNaN(parsed);
  let tmp22 = !isNaNResult;
  if (!isNaNResult) {
    tmp22 = parsed >= 0;
  }
  let tmp23 = tmp10;
  if (tmp10) {
    let tmp24 = tmp19;
    if (!tmp19) {
      tmp24 = tmp22;
    }
    tmp23 = tmp24;
  }
  closure_6 = tmp23;
  const tmp13 = _slicedToArray(noop.useState(null), 2);
  let amount;
  if (controlledSetting != null) {
    amount = controlledSetting.amount;
  }
  if (amount == null) {
    amount = null;
  }
  const pendingCapAmount = require("SpendingLimitUtils").getPendingCapAmount(tmp14, amount, num);
  [obj4.isSubmitting, closure_8] = noop.useState(false);
  const items3 = [tmp23, tmp19, pendingCapAmount, teenId, formatted];
  let obj4 = {
    isLoaded: tmp10,
    amountInput: tmp15,
    handleAmountChange: callback,
    currency: formatted,
    currencySymbol: memo,
    isClearingCap: tmp19,
    isOverspending: null,
    canSave: null,
    isSubmitting: null,
    renewalDate: null,
    monthlySpend: null,
    save: null,
  };
  let tmp29 = null != stateFromStores1;
  const callback1 = obj3.useCallback(
    asyncGeneratorStep(async () => {
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c4 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              if (closure_6) {
                closure_8(true);
                c3 = 1;
                if (closure_5) {
                  const ParentalControlledSpendingLimit2 = tmp3(tmp27[4]).ParentalControlledSpendingLimit;
                  c1 = 2;
                  c4 = 1;
                  const obj4 = {
                    value: ParentalControlledSpendingLimit2.updateControlledSetting(tmp3, null),
                    done: false,
                  };
                  return obj4;
                } else if (null != pendingCapAmount) {
                  const ParentalControlledSpendingLimit = tmp3(tmp27[4]).ParentalControlledSpendingLimit;
                  const obj5 = { amount: tmp16, currency: formatted };
                  c1 = 3;
                  c4 = 1;
                  const obj6 = {
                    value: ParentalControlledSpendingLimit.updateControlledSetting(tmp3, obj5),
                    done: false,
                  };
                  return obj6;
                }
              }
              c4 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } else if (1 === tmp7) {
            c3 = 0;
            closure_128_8(false);
            throw tmp27;
          } else if (2 === tmp7) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              closure_128_8(false);
              c4 = 3;
              const obj7 = { value, done: true };
              return obj7;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_128_8(false);
            c4 = 3;
            const obj = { value, done: true };
            return obj;
          }
          c3 = 0;
          closure_128_8(false);
        } catch (tmp27) {
          if (tmp4 === c3) {
            c4 = tmp2;
            throw tmp27;
          } else {
            c1 = tmp;
          }
        }
      }
    }),
    items3,
  );
  if (tmp29) {
    tmp29 = stateFromStores1 > 0;
  }
  if (tmp29) {
    tmp29 = null != pendingCapAmount;
  }
  if (tmp29) {
    tmp29 = pendingCapAmount <= stateFromStores1;
  }
  obj4.isOverspending = tmp29;
  obj4.canSave = tmp23;
  obj4.renewalDate = memo1;
  obj4.monthlySpend = stateFromStores1;
  obj4.save = callback1;
  return obj4;
}
