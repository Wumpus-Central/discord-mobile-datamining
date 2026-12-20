// discord_app/modules/premium/hooks/useDiscountOffer.tsx
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";
import UserOfferStore from "../../../stores/billing/UserOfferStore.tsx";

const require = globalThis.__r;

const require = fn;
const CHURN_DISCOUNT_IDS = fn(1393).CHURN_DISCOUNT_IDS;
const MAX_TIMEOUT_MS = fn(1071).MAX_TIMEOUT_MS;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/hooks/useDiscountOffer.tsx");

export default function useDiscountOffer(arg0, arg1) {
  _require = arg0;
  items = [UserOfferStore];
  stateFromStores = require("initialize").useStateFromStores(items, () => UserOfferStore.getUserDiscountOffer(closure_0));
  let hasExpiredResult;
  if (stateFromStores != null) {
    hasExpiredResult = stateFromStores.hasExpired();
  }
  let tmp4 = null;
  if (true === hasExpiredResult) {
    tmp4 = arg0;
  }
  const tmp5 = _slicedToArray(noop.useState(tmp4), 2);
  _slicedToArray = tmp5[1];
  noop = tmp6;
  const obj = require("initialize");
  const obj3 = noop;
  const items1 = [UserStore];
  let hasItem = null != arg0;
  const stateFromStores1 = require("initialize").useStateFromStores(items1, () => closure_0(stateFromStores[7]).isPremium(currentUser.getCurrentUser()));
  if (hasItem) {
    hasItem = CHURN_DISCOUNT_IDS.includes(arg0);
  }
  const items2 = [null != arg0 && tmp5[0] === arg0, stateFromStores];
  const effect = obj3.useEffect(() => {
    if (!closure_3) {
      let hasAcknowledgedResult;
      if (stateFromStores != null) {
        hasAcknowledgedResult = stateFromStores.hasAcknowledged();
      }
      if (hasAcknowledgedResult) {
        const timeout = new closure_0(stateFromStores[8]).Timeout();
        let hasAcknowledgedResult1;
        if (stateFromStores != null) {
          hasAcknowledgedResult1 = stateFromStores.hasAcknowledged();
        }
        if (hasAcknowledgedResult1) {
          let num = 0;
          if (null != stateFromStores.expiresAt) {
            const expiresAt = stateFromStores.expiresAt;
            const _Date = Date;
            const time = expiresAt.getTime();
            num = time - Date.now();
          }
          const _Math = Math;
          timeout.start(Math.min(num, MAX_TIMEOUT_MS), () => {
            if (closure_2_1.hasExpired()) {
              closure_2_2(closure_2_1.discountId);
            } else {
              let hasAcknowledgedResult;
              if (closure_2_1 != null) {
                hasAcknowledgedResult = closure_2_1.hasAcknowledged();
              }
              if (hasAcknowledgedResult) {
                let num = 0;
                if (null != closure_2_1.expiresAt) {
                  let expiresAt = closure_2_1.expiresAt;
                  let _Date = Date;
                  let time = expiresAt.getTime();
                  num = time - Date.now();
                }
                if (closure_1_0 != null) {
                  let _Math = Math;
                  closure_1_0.start(Math.min(num, closure_3_7), () => {
                    if (closure_2_1.hasExpired()) {
                      closure_2_2(closure_2_1.discountId);
                    } else {
                      let hasAcknowledgedResult;
                      if (closure_2_1 != null) {
                        hasAcknowledgedResult = closure_2_1.hasAcknowledged();
                      }
                      if (hasAcknowledgedResult) {
                        let num = 0;
                        if (null != closure_2_1.expiresAt) {
                          let expiresAt = closure_2_1.expiresAt;
                          let _Date = Date;
                          let time = expiresAt.getTime();
                          num = time - Date.now();
                        }
                        if (closure_1_0 != null) {
                          let _Math = Math;
                          closure_1_0.start(Math.min(num, closure_3_7), () => {
                            if (closure_2_1.hasExpired()) {
                              closure_2_2(closure_2_1.discountId);
                            } else {
                              let hasAcknowledgedResult;
                              if (closure_2_1 != null) {
                                hasAcknowledgedResult = closure_2_1.hasAcknowledged();
                              }
                              if (hasAcknowledgedResult) {
                                let num = 0;
                                if (null != closure_2_1.expiresAt) {
                                  let expiresAt = closure_2_1.expiresAt;
                                  let _Date = Date;
                                  let time = expiresAt.getTime();
                                  num = time - Date.now();
                                }
                                if (closure_1_0 != null) {
                                  let _Math = Math;
                                  closure_1_0.start(Math.min(num, closure_3_7), /* F143433 */ function() { ... });
                                }
                              }
                            }
                          });
                        }
                      }
                    }
                  });
                }
              }
            }
          });
        }
        return () => timeout.stop();
      }
    }
  }, items2);
  let tmp11 = null;
  if (!(null != arg0 && tmp5[0] === arg0)) {
    if (stateFromStores1) {
      if (!arg1) {
        tmp11 = null;
      }
    }
    tmp11 = stateFromStores;
  }
  return tmp11;
};