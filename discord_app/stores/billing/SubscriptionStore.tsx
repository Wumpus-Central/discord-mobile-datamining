// discord_app/stores/billing/SubscriptionStore.tsx
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import OverridePremiumTypeStore from "../../modules/premium/OverridePremiumTypeStore.tsx";
import AuthenticationStore from "../AuthenticationStore.tsx";

function reset() {
  closure_8 = null;
  items1 = null;
  c10 = null;
  c11 = false;
  closure_12 = null;
  c13 = false;
  c14 = false;
  c16 = false;
  c17 = null;
}
const isNoneSubscription = fn(2180).isNoneSubscription;
const SubscriptionRecord = fn(2189).SubscriptionRecord;
const Constants = fn(1071);
({ SubscriptionStatusTypes: closure_4, SubscriptionTypes: hasOwnProperty } = Constants);
let obj = null;
let closure_8 = null;
let items1 = null;
let c10 = null;
let c11 = false;
let closure_12 = null;
let c13 = false;
let c14 = false;
let c15 = null;
let c16 = false;
let c17 = null;
const Store = initializeDefault.Store;
class SubscriptionStore extends Store {}
const prototype = SubscriptionStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(AuthenticationStore, OverridePremiumTypeStore);
};
prototype["hasFetchedSubscriptions"] = function hasFetchedSubscriptions() {
  return null != obj;
};
prototype["hasFetchedMostRecentPremiumTypeSubscription"] = function hasFetchedMostRecentPremiumTypeSubscription() {
  return c11;
};
prototype["hasFetchedPreviousPremiumTypeSubscription"] = function hasFetchedPreviousPremiumTypeSubscription() {
  return c13;
};
prototype["getPremiumSubscription"] = function getPremiumSubscription(arg0) {
  let flag = arg0;
  if (arg0 === undefined) {
    flag = true;
  }
  const PREMIUM = constants2.PREMIUM;
  if (flag === undefined) {
    flag = true;
  }
  if (PREMIUM !== constants2.PREMIUM) {
    const tmp5 = flag ? obj2 : obj;
    let tmp4 = null;
    if (null != tmp5) {
      tmp4 = null;
      const keys = Object.keys();
      if (keys !== undefined) {
        tmp4 = null;
        while (keys[tmp] !== undefined) {
          let tmp14 = tmp5[tmp9];
          tmp4 = null;
          if (tmp14.userId !== AuthenticationStore.getId()) {
            break;
          } else {
            if (tmp14.type !== PREMIUM) {
              continue;
            } else {
              let tmp11 = isNoneSubscription(tmp14.planId);
              let tmp12 = !tmp11;
              tmp4 = tmp14;
              if (!tmp11) {
                break;
              }
            }
            continue;
          }
        }
      }
    }
  } else {
    tmp4 = null;
  }
  return tmp4;
};
prototype["getPremiumTypeSubscription"] = function getPremiumTypeSubscription(arg0) {
  let flag = arg0;
  if (arg0 === undefined) {
    flag = true;
  }
  const PREMIUM = constants2.PREMIUM;
  if (flag === undefined) {
    flag = true;
  }
  if (PREMIUM !== constants2.PREMIUM) {
    const tmp5 = flag ? obj2 : obj;
    let tmp4 = null;
    if (null != tmp5) {
      tmp4 = null;
      const keys = Object.keys();
      if (keys !== undefined) {
        tmp4 = null;
        while (keys[tmp] !== undefined) {
          let tmp11 = tmp5[tmp9];
          tmp4 = null;
          if (tmp11.userId !== AuthenticationStore.getId()) {
            break;
          } else {
            tmp4 = tmp11;
            if (tmp11.type === PREMIUM) {
              break;
            }
          }
        }
      }
    }
  } else {
    tmp4 = null;
  }
  return tmp4;
};
prototype["getSubscriptions"] = function getSubscriptions() {
  let flag = arg0;
  if (arg0 === undefined) {
    flag = true;
  }
  return flag ? obj2 : obj;
};
prototype["getSubscriptionById"] = function getSubscriptionById(subscription_id) {
  let tmp2;
  if (obj != null) {
    tmp2 = tmp[subscription_id];
  }
  return tmp2;
};
prototype["getActiveGuildSubscriptions"] = function getActiveGuildSubscriptions() {
  return items1;
};
prototype["getActiveApplicationSubscriptions"] = function getActiveApplicationSubscriptions() {
  return c10;
};
prototype["getSubscriptionForPlanIds"] = function getSubscriptionForPlanIds(items) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = true;
  }
  set = new Set(items);
  const tmp2 = flag ? obj2 : obj;
  let tmp3 = null;
  if (null != tmp2) {
    const _Object = Object;
    const values = Object.values(tmp2);
    let found = values.find((items) => {
      items = items.items;
      return items.some((planId) => set.has(planId.planId));
    });
    if (found == null) {
      found = null;
    }
    tmp3 = found;
  }
  return tmp3;
};
prototype["getMostRecentPremiumTypeSubscription"] = function getMostRecentPremiumTypeSubscription() {
  return closure_8;
};
prototype["getPreviousPremiumTypeSubscription"] = function getPreviousPremiumTypeSubscription() {
  return closure_12;
};
prototype["getIsSubscriptionEligibleForReward"] = function getIsSubscriptionEligibleForReward() {
  return c15;
};
prototype["getIsFetchingSubscriptionRewardEligibility"] = function getIsFetchingSubscriptionRewardEligibility() {
  return c14;
};
prototype["getIsFetchingMostRecentSubscription"] = function getIsFetchingMostRecentSubscription() {
  return c16;
};
prototype["getLastLazyPerkSync"] = function getLastLazyPerkSync() {
  return c17;
};
prototype["getPremiumGroupSubscription"] = function getPremiumGroupSubscription() {
  const PREMIUM = constants2.PREMIUM;
  if (PREMIUM !== constants2.PREMIUM) {
    let tmp3 = null;
    if (null != obj2) {
      tmp3 = null;
      const keys = Object.keys();
      if (keys !== undefined) {
        tmp3 = null;
        while (keys[tmp] !== undefined) {
          let tmp11 = obj2[tmp8];
          tmp3 = null;
          if (tmp11.userId !== AuthenticationStore.getId()) {
            break;
          } else {
            if (tmp11.type !== PREMIUM) {
              continue;
            } else {
              let tmp9 = tmp11.hasAnyPremiumGroup && tmp11.statusAllowsPerks;
              tmp3 = tmp11;
              if (tmp9) {
                break;
              }
            }
            continue;
          }
        }
      }
    }
  } else {
    tmp3 = null;
  }
  return tmp3;
};
SubscriptionStore.displayName = "SubscriptionStore";
obj = {
  BILLING_SUBSCRIPTION_FETCH_SUCCESS: function handleSubscriptionsFetch(subscriptions) {
    subscriptions = subscriptions.subscriptions;
    obj = {};
    obj2 = {};
    items = [];
    items1 = [];
    const id = items1.getId();
    const item = subscriptions.forEach((user_id) => {
      if (user_id.user_id === closure_4) {
        const fromServer = SubscriptionRecord.createFromServer(user_id);
        let result = fromServer;
        if (undefined === fromServer.pause) {
          result = fromServer;
          if (null != tmp) {
            result = fromServer.set("pause", tmp.pause);
          }
        }
        obj[result.id] = result;
        if (result.status !== constants.UNPAID) {
          obj2[result.id] = result;
          let tmp7 = result.type === constants2.GUILD;
          if (tmp7) {
            tmp7 = result.status !== constants.ENDED;
          }
          if (tmp7) {
            items.push(result);
          }
          if (tmp10) {
            items1.push(result);
          }
          tmp10 = result.type === constants2.APPLICATION && result.status !== constants.ENDED;
        }
      }
    });
    const lastLazyPerkSync = subscriptions.lastLazyPerkSync;
  },
  BILLING_SUBSCRIPTION_UPDATE_SUCCESS: function handleSubscriptionUpdate(subscription) {
    subscription = subscription.subscription;
    if (subscription.user_id === AuthenticationStore.getId()) {
      const fromServer = SubscriptionRecord.createFromServer(subscription);
      let tmp;
      if (obj != null) {
        tmp = tmp38[fromServer.id];
      }
      let result = fromServer;
      if (undefined === fromServer.giftSubscription) {
        result = fromServer;
        if (null != tmp) {
          result = fromServer.set("giftSubscription", tmp.giftSubscription);
        }
      }
      if (tmp != null) {
        const activeDiscount = tmp.activeDiscount;
      }
      let result1 = result;
      if (null == result.activeDiscount) {
        result1 = result;
        if (null != activeDiscount) {
          const metadata = result.metadata;
          let active_discount_id;
          if (metadata != null) {
            active_discount_id = metadata.active_discount_id;
          }
          result1 = result;
          if (activeDiscount.id === active_discount_id) {
            result1 = result.set("activeDiscount", activeDiscount);
          }
        }
      }
      obj = {};
      const merged = Object.assign(obj);
      obj[result1.id] = result1;
      if (result1.status !== constants.UNPAID) {
        obj2 = {};
        const merged1 = Object.assign(obj2);
        obj2[result1.id] = result1;
      }
      let tmp12 = null != items1;
      if (tmp12) {
        tmp12 = result1.type === constants2.GUILD;
      }
      if (!tmp12) {
        let tmp25 = null != _null;
        if (tmp25) {
          tmp25 = result1.type === constants2.APPLICATION;
        }
        if (tmp25) {
          const findIndexResult = _null.findIndex((id) => id.id === result1.id);
          if (-1 === findIndexResult) {
            items = [result1];
            HermesBuiltin.arraySpread(_null, 1);
            let tmp33 = items;
          } else {
            items = [];
            HermesBuiltin.arraySpread(_null, 0);
            if (result1.status === constants.UNPAID) {
              items.splice(findIndexResult, 1);
              tmp33 = items;
            }
            items[findIndexResult] = result1;
            tmp33 = items;
          }
          items1 = tmp33;
        }
      } else {
        const findIndexResult1 = items1.findIndex((id) => id.id === result1.id);
        if (-1 === findIndexResult1) {
          items1 = [result1];
          HermesBuiltin.arraySpread(tmp14, 1);
          let tmp20 = items1;
        } else {
          items1 = [];
          HermesBuiltin.arraySpread(tmp14, 0);
          if (result1.status === constants.UNPAID) {
            items1.splice(findIndexResult1, 1);
            tmp20 = items1;
          }
          items1[findIndexResult1] = result1;
          tmp20 = items1;
        }
        items1 = tmp20;
      }
    }
  },
  BILLING_MOST_RECENT_SUBSCRIPTION_FETCH_START: function handleMostRecentSubscriptionFetchStart() {
    c16 = true;
  },
  BILLING_MOST_RECENT_SUBSCRIPTION_FETCH_SUCCESS: function handleMostRecentSubscriptionFetch(subscription) {
    subscription = subscription.subscription;
    c11 = true;
    c16 = false;
    if (null != subscription) {
      if (subscription.user_id !== AuthenticationStore.getId()) {
        c11 = false;
      } else {
        closure_8 = SubscriptionRecord.createFromServer(subscription);
      }
    }
  },
  BILLING_MOST_RECENT_SUBSCRIPTION_FETCH_FAIL: function handleMostRecentSubscriptionFetchFail() {
    c16 = false;
  },
  BILLING_PREVIOUS_PREMIUM_SUBSCRIPTION_FETCH_SUCCESS: function handlePreviousSubscriptionFetch(subscription) {
    subscription = subscription.subscription;
    c13 = true;
    if (null != subscription) {
      if (subscription.user_id !== AuthenticationStore.getId()) {
        c13 = false;
      } else {
        closure_12 = SubscriptionRecord.createFromServer(subscription);
      }
    }
  },
  BILLING_SUBSCRIPTION_RESET: reset,
  BILLING_SUBSCRIPTION_REWARD_ELIGIBILITY_FETCH_START: function handleSubscriptionRewardEligibilityFetchStart() {
    c14 = true;
  },
  BILLING_SUBSCRIPTION_REWARD_ELIGIBILITY_FETCH_SUCCESS: function handleSubscriptionRewardEligibilityFetch(eligible) {
    eligible = eligible.eligible;
    c14 = false;
  },
  BILLING_SUBSCRIPTION_REWARD_ELIGIBILITY_FETCH_FAILURE: function handleSubscriptionRewardEligibilityFetchFailed(arg0) {
    if (arg0 == null) {
      throw new TypeError("Cannot destructure 'undefined' or 'null'.");
    } else {
      c15 = false;
      c14 = false;
    }
  },
  SET_PREMIUM_TYPE_OVERRIDE: function handlePremiumTypeOverride() {
    return true;
  },
  LOGOUT: reset,
};
const subscriptionStore = new SubscriptionStore(DispatcherDefault, obj);
const size = fn(2);
let result = size.fileFinishedImporting("stores/billing/SubscriptionStore.tsx");

export default subscriptionStore;
export function getSubscriptionOfType(arg0, fn) {
  let flag = arg2;
  if (arg2 === undefined) {
    flag = true;
  }
  if (arg0 === constants2.PREMIUM) {
    if (null === OverridePremiumTypeStore.getPremiumTypeOverride()) {
      return null;
    }
  }
  const tmp3 = flag ? obj2 : obj;
  if (null == tmp3) {
    return null;
  } else {
    for (const key10014 in tmp3) {
      let tmp6 = tmp3[key10014];
      if (tmp6.userId !== AuthenticationStore.getId()) {
        return null;
      } else {
        if (tmp6.type !== arg0) {
          continue;
        } else {
          return tmp6;
        }
        continue;
      }
    }
    return null;
  }
}
