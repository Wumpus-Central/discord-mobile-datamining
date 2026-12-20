// discord_app/modules/premium/hooks/useTrialOffer.tsx
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";
import UserOfferStore from "../../../stores/billing/UserOfferStore.tsx";

const require = globalThis.__r;

const require = fn;
const MAX_TIMEOUT_MS = fn(1071).MAX_TIMEOUT_MS;
const size = fn(2);
let result = size.fileFinishedImporting("modules/premium/hooks/useTrialOffer.tsx");

export function useTrialOffer(React3) {
  _require = React3;
  items = [UserOfferStore];
  stateFromStores = require("initialize").useStateFromStores(items, () => UserOfferStore.getUserTrialOffer(closure_0));
  let hasExpired;
  if (stateFromStores != null) {
    hasExpired = stateFromStores.hasExpired;
  }
  let tmp5 = null;
  if (true === hasExpired) {
    tmp5 = React3;
  }
  const tmp6 = _slicedToArray(noop.useState(tmp5), 2);
  _slicedToArray = tmp6[1];
  noop = tmp7;
  const obj = require("initialize");
  const obj3 = noop;
  const items1 = [UserStore];
  const stateFromStores1 = require("initialize").useStateFromStores(items1, () => React3(stateFromStores[6]).isPremium(currentUser.getCurrentUser()));
  let result = !stateFromStores1;
  if (stateFromStores1) {
    result = UserOfferStore.canFractionalPremiumUserUseOffer();
  }
  const items2 = [null != React3 && tmp6[0] === React3, stateFromStores];
  const effect = obj3.useEffect(() => {
    if (!closure_3) {
      if (null != stateFromStores) {
        if (stateFromStores.hasAcknowledged) {
          const timeout = new React3(stateFromStores[7]).Timeout();
          if (null != stateFromStores) {
            let num = 0;
            if (null != stateFromStores.expiresAt) {
              const expiresAt = stateFromStores.expiresAt;
              const _Date = Date;
              const time = expiresAt.getTime();
              num = time - Date.now();
            }
            const _Math = Math;
            timeout.start(Math.min(num, MAX_TIMEOUT_MS), () => {
              if (closure_2_1.hasExpired) {
                closure_2_2(closure_2_1.trialId);
              } else if (null != closure_2_1) {
                let num = 0;
                if (null != closure_2_1.expiresAt) {
                  let expiresAt = closure_2_1.expiresAt;
                  let _Date = Date;
                  let time = expiresAt.getTime();
                  num = time - Date.now();
                }
                if (closure_1_0 != null) {
                  let _Math = Math;
                  closure_1_0.start(Math.min(num, closure_3_6), () => {
                    if (closure_2_1.hasExpired) {
                      closure_2_2(closure_2_1.trialId);
                    } else if (null != closure_2_1) {
                      let num = 0;
                      if (null != closure_2_1.expiresAt) {
                        let expiresAt = closure_2_1.expiresAt;
                        let _Date = Date;
                        let time = expiresAt.getTime();
                        num = time - Date.now();
                      }
                      if (closure_1_0 != null) {
                        let _Math = Math;
                        closure_1_0.start(Math.min(num, closure_3_6), () => {
                          if (closure_2_1.hasExpired) {
                            closure_2_2(closure_2_1.trialId);
                          } else if (null != closure_2_1) {
                            let num = 0;
                            if (null != closure_2_1.expiresAt) {
                              let expiresAt = closure_2_1.expiresAt;
                              let _Date = Date;
                              let time = expiresAt.getTime();
                              num = time - Date.now();
                            }
                            if (closure_1_0 != null) {
                              let _Math = Math;
                              closure_1_0.start(Math.min(num, closure_3_6), /* F142679 */ function() { ... });
                            }
                          }
                        });
                      }
                    }
                  });
                }
              }
            });
          }
          return () => timeout.stop();
        }
      }
    }
  }, items2);
  let tmp11 = null;
  if (!(null != React3 && tmp6[0] === React3)) {
    tmp11 = null;
    if (result) {
      tmp11 = stateFromStores;
    }
  }
  return tmp11;
}