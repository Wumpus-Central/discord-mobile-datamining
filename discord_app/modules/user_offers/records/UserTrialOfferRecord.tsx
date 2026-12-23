// discord_app/modules/user_offers/records/UserTrialOfferRecord.tsx
import OfferDateUtils from "../OfferDateUtils.tsx";
import Record from "../../../lib/Record.tsx";
import SubscriptionTrialRecord from "../../billing/records/SubscriptionTrialRecord.tsx";

require = fn;
let closure_3 = fn(1394).PREMIUM_TIER_2_REFERRAL_TRIAL_ID;
let UserTrialOfferRecord;
class UserTrialOfferRecord extends tmp2 {
  constructor(arg0) {
    tmp = new UserTrialOfferRecord(new.target, new.target, global, UserTrialOfferRecord);
    ({ id: tmp.id, userId: tmp.userId, trialId: tmp.trialId, expiresAt } = global);
    if (expiresAt == null) {
      expiresAt = null;
    }
    tmp.expiresAt = expiresAt;
    ({ acknowledgedAt: tmp.acknowledgedAt, offerExpiresAt: tmp.offerExpiresAt, referrerId } = global);
    if (referrerId == null) {
      referrerId = null;
    }
    tmp.referrerId = referrerId;
    referrer = global.referrer;
    if (referrer == null) {
      referrer = null;
    }
    tmp.referrer = referrer;
    subscriptionTrial = global.subscriptionTrial;
    if (subscriptionTrial == null) {
      subscriptionTrial = null;
    }
    tmp.subscriptionTrial = subscriptionTrial;
    redeemedAt = global.redeemedAt;
    if (redeemedAt == null) {
      redeemedAt = null;
    }
    tmp.redeemedAt = redeemedAt;
    flag = global.isGeneric;
    if (flag == null) {
      flag = false;
    }
    tmp.isGeneric = flag;
    prop = global.paymentGatewayOfferNames;
    if (prop == null) {
      prop = {};
    }
    tmp.paymentGatewayOfferNames = prop;
    return tmp;
  }
}
const prototype = UserTrialOfferRecord.prototype;
UserTrialOfferRecord["createFromServer"] = function createFromServer(id) {
  const obj = {
    id: id.id,
    userId: id.user_id,
    trialId: id.trial_id,
    expiresAt: null,
    acknowledgedAt: null,
    offerExpiresAt: null,
    referrerId: null,
    referrer: null,
    subscriptionTrial: null,
    redeemedAt: null,
    isGeneric: null,
    paymentGatewayOfferNames: null,
  };
  let date = null;
  if (null != id.expires_at) {
    const _Date = Date;
    date = new Date(id.expires_at);
  }
  obj.expiresAt = date;
  obj.acknowledgedAt = OfferDateUtils.parseOptionalOfferDate(id.acknowledged_at);
  obj.offerExpiresAt = OfferDateUtils.parseOptionalOfferDate(id.offer_expires_at);
  let referrer_id = id.referrer_id;
  if (referrer_id == null) {
    referrer_id = null;
  }
  obj.referrerId = referrer_id;
  let referrer = id.referrer;
  if (referrer == null) {
    referrer = null;
  }
  obj.referrer = referrer;
  let fromServer = null;
  if (null != id.subscription_trial) {
    fromServer = SubscriptionTrialRecord.createFromServer(id.subscription_trial);
  }
  obj.subscriptionTrial = fromServer;
  let date1 = null;
  if (null != id.redeemed_at) {
    const _Date2 = Date;
    date1 = new Date(id.redeemed_at);
  }
  obj.redeemedAt = date1;
  let flag = id.is_generic;
  if (flag == null) {
    flag = false;
  }
  obj.isGeneric = flag;
  let prop = id.payment_gateway_offer_names;
  if (prop == null) {
    prop = {};
  }
  obj.paymentGatewayOfferNames = prop;
  return new UserTrialOfferRecord(obj);
};
Object.defineProperty(prototype, "hasExpired", {
  get: function hasExpired() {
    let tmp2 = null != this.expiresAt;
    if (tmp2) {
      const _Date = Date;
      const expiresAt = tmp.expiresAt;
      const timestamp = Date.now();
      tmp2 = timestamp > expiresAt.getTime();
    }
    return tmp2;
  },
  set: undefined,
});
Object.defineProperty(prototype, "isRedeemed", {
  get: function isRedeemed() {
    return null != this.redeemedAt;
  },
  set: undefined,
});
Object.defineProperty(prototype, "hasAcknowledged", {
  get: function hasAcknowledged() {
    return null != this.expiresAt;
  },
  set: undefined,
});
Object.defineProperty(prototype, "isReferralTrial", {
  get: function isReferralTrial() {
    let tmp = this.trialId === closure_3;
    if (!tmp) {
      tmp = null != this.referrerId;
    }
    return tmp;
  },
  set: undefined,
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_offers/records/UserTrialOfferRecord.tsx");

export default UserTrialOfferRecord;
