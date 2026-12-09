// discord_app/modules/guild_role_subscriptions/subscriptionUtils.tsx
import _modDef38 from "../../../_runtime/metro/00038__.js";
import Constants from "../../Constants.tsx";
import size from "../../../_runtime/metro/00002__.js";

function getRoleSubscriptionPlanId(items) {
  items = items.items;
  _modDef38(1 === items.length, "more than 1 subscription item for role subscription");
  return items[0].planId;
}
function getPeriodEndMs(currentPeriodEnd) {
  currentPeriodEnd = currentPeriodEnd.currentPeriodEnd;
  let time;
  if (currentPeriodEnd != null) {
    time = currentPeriodEnd.getTime();
  }
  let tmp2 = null;
  if (null != time) {
    const _Number = Number;
    tmp2 = null;
    if (Number.isFinite(time)) {
      tmp2 = null;
      if (time > 0) {
        tmp2 = time;
      }
    }
  }
  return tmp2;
}
function isRoleSubscriptionEnded(status) {
  if (timestamp === undefined) {
    const _Date = Date;
    timestamp = Date.now();
  }
  if (status.status === constants.ENDED) {
    return true;
  } else if (status.status !== tmp3.CANCELED) {
    return false;
  } else {
    const currentPeriodEnd = status.currentPeriodEnd;
    let time;
    if (currentPeriodEnd != null) {
      time = currentPeriodEnd.getTime();
    }
    let tmp6 = null;
    if (null != time) {
      const _Number = Number;
      tmp6 = null;
      if (Number.isFinite(time)) {
        tmp6 = null;
        if (time > 0) {
          tmp6 = time;
        }
      }
    }
    return null != tmp6 && tmp6 <= timestamp;
  }
}
({ SubscriptionStatusTypes: c2, SubscriptionTypes: c3 } = Constants);
const ResubscribeAction = {
  TRIAL_ALERT: "TRIAL_ALERT",
  PURCHASE_PAGE: "PURCHASE_PAGE",
  NATIVE_PURCHASE: "NATIVE_PURCHASE",
  API: "API",
};
const result = size.fileFinishedImporting("modules/guild_role_subscriptions/subscriptionUtils.tsx");

export { getRoleSubscriptionPlanId };
export function getRoleSubscriptionMutationPlanId(renewalMutations) {
  items = undefined;
  if (renewalMutations != null) {
    renewalMutations = renewalMutations.renewalMutations;
    if (renewalMutations != null) {
      items = renewalMutations.items;
    }
  }
  if (null != items) {
    _modDef38(items.length <= 1, "more than 1 renewal mutation for role subscription");
    let planId;
    if (items != null) {
      planId = items[0].planId;
    }
    return planId;
  }
}
export { isRoleSubscriptionEnded };
export { ResubscribeAction };
export function getResubscribeAction(isPurchasedViaAppleGeneric, isTrial, arg2) {
  let timestamp = arg2;
  if (arg2 === undefined) {
    const _Date = Date;
    timestamp = Date.now();
  }
  if (isTrial) {
    let API = obj.TRIAL_ALERT;
  } else if (isPurchasedViaAppleGeneric.isPurchasedViaAppleGeneric) {
    if (timestamp === undefined) {
      const _Date2 = Date;
      timestamp = Date.now();
    }
    let flag = true;
    if (isPurchasedViaAppleGeneric.status !== constants.ENDED) {
      flag = false;
      if (isPurchasedViaAppleGeneric.status === tmp6.CANCELED) {
        const currentPeriodEnd = isPurchasedViaAppleGeneric.currentPeriodEnd;
        let time;
        if (currentPeriodEnd != null) {
          time = currentPeriodEnd.getTime();
        }
        let tmp9 = null;
        if (null != time) {
          const _Number = Number;
          tmp9 = null;
          if (Number.isFinite(time)) {
            tmp9 = null;
            if (time > 0) {
              tmp9 = time;
            }
          }
        }
        flag = null != tmp9 && tmp9 <= timestamp;
        const tmp11 = null != tmp9 && tmp9 <= timestamp;
      }
    }
  } else {
    API = obj.API;
  }
  return API;
}
export function getActiveRoleSubscriptionsByPlanId(values) {
  let timestamp = bound;
  if (bound === undefined) {
    const _Date = Date;
    timestamp = Date.now();
  }
  const obj = {};
  const iter = values[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp4 = nextResult;
    let tmp6 = nextResult.type !== constants2.GUILD;
    if (!tmp6) {
      tmp6 = isRoleSubscriptionEnded(tmp4, timestamp);
    }
    if (!tmp6) {
      obj[getRoleSubscriptionPlanId(tmp4)] = tmp4;
    }
    continue;
  }
  return obj;
}
export function getNextRoleSubscriptionPeriodEnd(values) {
  let timestamp = bound;
  if (bound === undefined) {
    const _Date = Date;
    timestamp = Date.now();
  }
  let tmp3 = null;
  const iter = values[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp5 = nextResult;
    if (nextResult.type === constants2.GUILD) {
      if (tmp5.status === constants.CANCELED) {
        let tmp11 = getPeriodEndMs(tmp5);
        let tmp12 = tmp11;
        let tmp13 = null != tmp11;
        if (tmp13) {
          tmp13 = tmp12 > timestamp;
        }
        if (tmp13) {
          let tmp16 = null == tmp3;
          if (!tmp16) {
            tmp16 = tmp12 < tmp3;
          }
          tmp13 = tmp16;
        }
        if (tmp13) {
          tmp3 = tmp11;
        }
      }
    }
    continue;
  }
  return tmp3;
}
