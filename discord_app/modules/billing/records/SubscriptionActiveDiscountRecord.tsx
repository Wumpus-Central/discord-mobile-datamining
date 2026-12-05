// discord_app/modules/billing/records/SubscriptionActiveDiscountRecord.tsx
import Record from "../../../lib/Record.tsx";

const constants = fn(1391).DiscountUserUsageLimitIntervalTypes;
let SubscriptionActiveDiscountRecord;
class SubscriptionActiveDiscountRecord extends tmp2 {
  constructor(arg0) {
    tmp = new SubscriptionActiveDiscountRecord(new.target, new.target, global);
    ({ id: tmp.id, amount: tmp.amount, expiresAt } = global);
    if (expiresAt == null) {
      expiresAt = null;
    }
    tmp.expiresAt = expiresAt;
    userUsageLimit = global.userUsageLimit;
    if (userUsageLimit == null) {
      userUsageLimit = null;
    }
    tmp.userUsageLimit = userUsageLimit;
    prop = global.userUsageLimitInterval;
    if (prop == null) {
      prop = null;
    }
    tmp.userUsageLimitInterval = prop;
    return tmp;
  }
}
const prototype = SubscriptionActiveDiscountRecord.prototype;
SubscriptionActiveDiscountRecord["createFromServer"] = function createFromServer(expires_at) {
  ({ id, amount } = expires_at);
  let date = null;
  if (null != expires_at.expires_at) {
    const _Date = Date;
    date = new Date(expires_at.expires_at);
  }
  ({ user_usage_limit, user_usage_limit_interval } = expires_at);
  if (typeof SubscriptionActiveDiscountRecord === "function") {
    const tmp10 = new SubscriptionActiveDiscountRecord(
      tmp4,
      _Date,
      SubscriptionActiveDiscountRecord,
      new.target,
      id,
      amount,
      date,
      user_usage_limit,
    );
    tmp10.id = id;
    tmp10.amount = amount;
    if (date == null) {
      date = null;
    }
    tmp10.expiresAt = date;
    if (user_usage_limit == null) {
      user_usage_limit = null;
    }
    tmp10.userUsageLimit = user_usage_limit;
    if (user_usage_limit_interval == null) {
      user_usage_limit_interval = null;
    }
    tmp10.userUsageLimitInterval = user_usage_limit_interval;
    return tmp10;
  } else {
    throw new TypeError("Trying to call a non-function");
  }
};
prototype["getDurationMonths"] = function getDurationMonths() {
  const self = this;
  let tmp = null;
  if (null != this.userUsageLimit) {
    tmp = null;
    if (self.userUsageLimit > 0) {
      if (self.userUsageLimitInterval === constants.MONTH) {
        let userUsageLimit = self.userUsageLimit;
      } else {
        userUsageLimit = null;
        if (self.userUsageLimitInterval === tmp2.YEAR) {
          userUsageLimit = 12 * self.userUsageLimit;
        }
      }
    }
  }
  return tmp;
};
prototype["getMarketingInfo"] = function getMarketingInfo() {
  const self = this;
  const durationMonths = this.getDurationMonths();
  let tmp2 = null;
  if (null != durationMonths) {
    const obj = { percentage: self.amount, duration: durationMonths, discountId: self.id };
    tmp2 = obj;
  }
  return tmp2;
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/billing/records/SubscriptionActiveDiscountRecord.tsx");

export default SubscriptionActiveDiscountRecord;
