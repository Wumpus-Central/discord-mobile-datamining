// discord_app/modules/slayer_storefront/utils/SlayerStorefrontTimeUtils.tsx
import DurationsDefault from "../../../utils/Durations.tsx";
import util from "../../../intl/index.native.tsx";
import _modDef2173 from "../../../../_runtime/metro/02173__.js";
import _modDef4240 from "../intl/SlayerStorefront.messages.js";
import useIntervalDefault from "../../../hooks/useInterval.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function getLimitedOfferTimeLeft(stateFromStores) {
  if (null == stateFromStores) {
    return null;
  } else {
    const diffResult = _modDef2173(stateFromStores).diff(_modDef2173(), "seconds");
    let tmp4 = null;
    if (diffResult > 0) {
      const time = { days: null, hours: null, minutes: null, seconds: null };
      const _Math = Math;
      time.days = Math.floor(diffResult / DurationsDefault.Seconds.DAY);
      const _Math2 = Math;
      const result = diffResult % DurationsDefault.Seconds.DAY;
      time.hours = Math.floor(result / DurationsDefault.Seconds.HOUR);
      const _Math3 = Math;
      const result1 = diffResult % DurationsDefault.Seconds.HOUR;
      time.minutes = Math.floor(result1 / DurationsDefault.Seconds.MINUTE);
      time.seconds = diffResult % DurationsDefault.Seconds.MINUTE;
      tmp4 = time;
    }
    return tmp4;
  }
}
function formatLimitedOfferTimeLeft(stateFromStores) {
  const tmp = getLimitedOfferTimeLeft(stateFromStores);
  if (null == tmp) {
    return null;
  } else {
    ({ days, hours } = tmp);
    if (days > 0) {
      const intl3 = util.intl;
      const obj2 = { days };
      let formatToPlainStringResult = intl3.formatToPlainString(util.t.BXpdIg, obj2);
    } else if (hours > 0) {
      const intl2 = util.intl;
      const obj3 = { hours };
      formatToPlainStringResult = intl2.formatToPlainString(_modDef4240.PPaJSw, obj3);
    } else {
      const intl = util.intl;
      const obj = { minutes: null };
      const _Math = Math;
      obj.minutes = Math.max(tmp12, 1);
      formatToPlainStringResult = intl.formatToPlainString(_modDef4240["7Z+aIf"], obj);
    }
    return formatToPlainStringResult;
  }
}
const size = fn(2);
let result = size.fileFinishedImporting("modules/slayer_storefront/utils/SlayerStorefrontTimeUtils.tsx");

export { getLimitedOfferTimeLeft };
export function useIsLimitedOfferExpired(stateFromStores) {
  let tmp = null != stateFromStores;
  if (tmp) {
    tmp = null == getLimitedOfferTimeLeft(stateFromStores);
  }
  let SECOND = null;
  if (null != stateFromStores) {
    SECOND = null;
    if (!tmp) {
      SECOND = DurationsDefault.Millis.SECOND;
    }
  }
  useIntervalDefault(
    _slicedToArray(
      noop.useReducer((arg0) => arg0 + 1, 0),
      2,
    )[1],
    SECOND,
  );
  return tmp;
}
export { formatLimitedOfferTimeLeft };
export function useTickingFormattedLimitedOfferTimeLeft(endDate) {
  closure_0 = endDate;
  let flag = enabled;
  if (enabled === undefined) {
    flag = true;
  }
  const tmp = _slicedToArray(
    noop.useState(() => formatLimitedOfferTimeLeft(closure_0)),
    2,
  );
  importDefault = tmp[1];
  let num = null;
  if (flag) {
    num = 1000;
  }
  useIntervalDefault(() => {
    closure_1(formatLimitedOfferTimeLeft(closure_0));
  }, num);
  let first = null;
  if (flag) {
    first = tmp[0];
  }
  return first;
}
