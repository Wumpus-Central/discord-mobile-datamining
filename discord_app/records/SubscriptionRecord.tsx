// discord_app/records/SubscriptionRecord.tsx
import PremiumTypeUtils from "../utils/PremiumTypeUtils.tsx";
import PremiumSubscription from "../modules/premium/PremiumSubscription.tsx";
import Record from "../lib/Record.tsx";
import SubscriptionActiveDiscountRecord from "../modules/billing/records/SubscriptionActiveDiscountRecord.tsx";
import GooglePlayPriceChangeRecord from "../modules/premium/native/google_play_price_changes/GooglePlayPriceChangeRecord.tsx";
import InvoiceRecord from "InvoiceRecord.tsx";

require = fn;
function createSubscriptionItemFromServer(id) {
  return { id: id.id, planId: id.plan_id, quantity: id.quantity };
}
const Constants = fn(1071);
({
  PaymentGateways: closure_6,
  SubscriptionStatusTypes: metroImportDefault,
  SubscriptionStatusTypesSets: closure_8,
  SubscriptionTypes: closure_9,
} = Constants);
const BillingConstants = fn(2193);
({ SubscriptionPauseReason: closure_10, SubscriptionPauseReasonSets: closure_11 } = BillingConstants);
const PremiumConstants = fn(1393);
({ PREMIUM_PLANS: closure_12, SubscriptionPlanInfo: map1, SubscriptionPlans: closure_14 } = PremiumConstants);
let SubscriptionRecord;
class SubscriptionRecord extends tmp2 {
  constructor(arg0) {
    tmp6 = new SubscriptionRecord(tmp5, tmp4, tmp3, tmp2, tmp);
    ({
      id: tmp6.id,
      type: tmp6.type,
      items: tmp6.items,
      createdAt: tmp6.createdAt,
      canceledAt: tmp6.canceledAt,
      currentPeriodStart: tmp6.currentPeriodStart,
      currentPeriodEnd: tmp6.currentPeriodEnd,
      status: tmp6.status,
      paymentSourceId: tmp6.paymentSourceId,
      paymentGateway: tmp6.paymentGateway,
      paymentGatewayPlanId: tmp6.paymentGatewayPlanId,
      paymentGatewaySubscriptionId: tmp6.paymentGatewaySubscriptionId,
      trialId: tmp6.trialId,
      trialEndsAt: tmp6.trialEndsAt,
      renewalMutations: tmp6.renewalMutations,
      currency: tmp6.currency,
      pauseEndsAt: tmp6.pauseEndsAt,
      pauseReason: tmp6.pauseReason,
      metadata: tmp6.metadata,
      activeDiscount,
    } = global);
    if (activeDiscount == null) {
      activeDiscount = null;
    }
    tmp6.activeDiscount = activeDiscount;
    ({
      latestInvoice: tmp6.latestInvoice,
      useStorekitResubscribe: tmp6.useStorekitResubscribe,
      price: tmp6.price,
      userId: tmp6.userId,
      streakStartedAt: tmp6.streakStartedAt,
      eligiblePaymentGateways: tmp6.eligiblePaymentGateways,
      priceChange: tmp6.priceChange,
      giftSubscription: tmp6.giftSubscription,
      pause: tmp6.pause,
    } = global);
    renewalMutations = tmp6.renewalMutations;
    planId = global.items[0].planId;
    closure_0 = planId;
    planId = null;
    if (global.type === SubscriptionTypes.PREMIUM) {
      tmp10 = SubscriptionPlanInfo;
      ({ interval, intervalCount } = SubscriptionPlanInfo[global.items[0].planId]);
      tmp11 = closure_0;
      tmp12 = closure_2;
      obj = closure_0(closure_2[7]);
      basePlanIdForSubscriptionItems = obj.getBasePlanIdForSubscriptionItems(global.items, interval, intervalCount);
      closure_0 = basePlanIdForSubscriptionItems;
      tmp8 = null;
      tmp9 = basePlanIdForSubscriptionItems;
      if (null != renewalMutations) {
        tmp11Result = tmp11(tmp12[7]);
        basePlanIdForSubscriptionItems1 = tmp11Result.getBasePlanIdForSubscriptionItems(
          renewalMutations.items,
          interval,
          intervalCount,
        );
        planId = basePlanIdForSubscriptionItems1;
        tmp8 = basePlanIdForSubscriptionItems1;
        tmp9 = basePlanIdForSubscriptionItems;
      }
    } else {
      tmp7 = null != renewalMutations;
      if (tmp7) {
        num = 0;
        tmp7 = renewalMutations.items.length > 0;
      }
      tmp8 = null;
      tmp9 = planId;
      if (tmp7) {
        planId2 = renewalMutations.items[0].planId;
        planId = planId2;
        tmp8 = planId2;
        tmp9 = planId;
      }
    }
    tmp6.planId = tmp9;
    items = global.items;
    tmp6.additionalPlans = items.filter((planId) => planId.planId !== basePlanIdForSubscriptionItems);
    tmp15 = null != renewalMutations && null != tmp8;
    if (tmp15) {
      renewalMutations.planId = tmp8;
      items1 = renewalMutations.items;
      renewalMutations.additionalPlans = items1.filter((planId) => planId.planId !== planId2);
    }
    return tmp6;
  }
}
const prototype = SubscriptionRecord.prototype;
SubscriptionRecord["createFromServer"] = function createFromServer(id) {
  const obj = {
    id: id.id,
    type: id.type,
    createdAt: new Date(id.created_at),
    canceledAt: null,
    currentPeriodStart: null,
    currentPeriodEnd: null,
    status: null,
    paymentSourceId: null,
    paymentGateway: null,
    paymentGatewayPlanId: null,
    paymentGatewaySubscriptionId: null,
    trialId: null,
    trialEndsAt: null,
    items: null,
    renewalMutations: null,
    streakStartedAt: null,
    currency: null,
    pauseEndsAt: null,
    pauseReason: null,
    metadata: null,
    activeDiscount: null,
    useStorekitResubscribe: null,
    price: null,
    userId: null,
  };
  let date1 = null;
  if (null != id.canceled_at) {
    const _Date = Date;
    date1 = new Date(id.canceled_at);
  }
  obj.canceledAt = date1;
  const date = new Date(id.created_at);
  obj.currentPeriodStart = new Date(id.current_period_start);
  const date2 = new Date(id.current_period_start);
  obj.currentPeriodEnd = new Date(id.current_period_end);
  ({
    status: obj.status,
    payment_source_id: obj.paymentSourceId,
    payment_gateway: obj.paymentGateway,
    payment_gateway_plan_id: obj.paymentGatewayPlanId,
    payment_gateway_subscription_id: obj.paymentGatewaySubscriptionId,
    trial_id: obj.trialId,
  } = id);
  let date4 = null;
  if (null != id.trial_ends_at) {
    const _Date2 = Date;
    date4 = new Date(id.trial_ends_at);
  }
  obj.trialEndsAt = date4;
  items = id.items;
  obj.items = items.map(createSubscriptionItemFromServer);
  let tmp12 = null;
  if (null != id.renewal_mutations) {
    const obj2 = { items: null, paymentGatewayPlanId: null };
    const items1 = id.renewal_mutations.items;
    obj2.items = items1.map(createSubscriptionItemFromServer);
    obj2.paymentGatewayPlanId = id.renewal_mutations.payment_gateway_plan_id;
    tmp12 = obj2;
  }
  obj.renewalMutations = tmp12;
  let date5 = null;
  if (null != id.streak_started_at) {
    const _Date3 = Date;
    date5 = new Date(id.streak_started_at);
  }
  obj.streakStartedAt = date5;
  obj.currency = id.currency;
  let date6 = null;
  if (null != id.pause_ends_at) {
    const _Date4 = Date;
    date6 = new Date(id.pause_ends_at);
  }
  obj.pauseEndsAt = date6;
  ({ pause_reason: obj.pauseReason, metadata: obj.metadata } = id);
  let fromServer = null;
  if (null != id.active_discount) {
    fromServer = SubscriptionActiveDiscountRecord.createFromServer(id.active_discount);
  }
  obj.activeDiscount = fromServer;
  ({ use_storekit_resubscribe: obj.useStorekitResubscribe, price: obj.price, user_id: obj.userId } = id);
  if (null != id.latest_invoice) {
    const obj3 = { latestInvoice: InvoiceRecord.createInvoiceFromServer(id.latest_invoice) };
    let obj4 = obj3;
  } else {
    obj4 = {};
  }
  const merged = Object.assign(obj4);
  let prop = id.eligible_payment_gateways;
  if (prop == null) {
    prop = null;
  }
  obj.eligiblePaymentGateways = prop;
  let fromServer1 = null;
  if (null != id.price_change) {
    fromServer1 = GooglePlayPriceChangeRecord.createFromServer(id.price_change);
  }
  obj.priceChange = fromServer1;
  const gift_subscription = id.gift_subscription;
  let tmp26 = gift_subscription;
  if (null != gift_subscription) {
    const obj9 = {
      id: null,
      status: null,
      recipientUserId: null,
      acceptanceExpiresAt: null,
      initialGiftCode: null,
      initialEntitlementId: null,
    };
    ({ id: obj5.id, status: obj5.status, recipient_user_id: obj5.recipientUserId } = gift_subscription);
    const _Date5 = Date;
    const date7 = new Date(gift_subscription.acceptance_expires_at);
    obj9.acceptanceExpiresAt = date7;
    ({ initial_gift_code: obj5.initialGiftCode, initial_entitlement_id: obj5.initialEntitlementId } =
      gift_subscription);
    tmp26 = obj9;
  }
  obj.giftSubscription = tmp26;
  obj.pause = id.pause;
  return new SubscriptionRecord(obj);
};
prototype["getCurrentSubscriptionPlanIdForGroup"] = function getCurrentSubscriptionPlanIdForGroup(items) {
  items = this.items;
  const found = items.find((planId) => items.includes(planId.planId));
  let planId;
  if (found != null) {
    planId = found.planId;
  }
  return planId;
};
Object.defineProperty(prototype, "isPremium", {
  get: function isPremium() {
    return this.type === constants4.PREMIUM;
  },
  set: undefined,
});
Object.defineProperty(prototype, "isACOM", {
  get: function isACOM() {
    return this.paymentGateway === constants.APPLE_ADVANCED_COMMERCE;
  },
  set: undefined,
});
Object.defineProperty(prototype, "planIdForCurrencies", {
  get: function planIdForCurrencies() {
    const self = this;
    if (this.isPremium) {
      let tmp5 = null != self.planIdFromItems;
      if (tmp5) {
        tmp5 = "" !== self.planIdFromItems;
      }
      require("../../_runtime/metro/00038__.js")(tmp5, "Premium subscription has no planId for currencies");
      let planId = self.planIdFromItems;
      const tmp3 = require("../../_runtime/metro/00038__.js");
    } else {
      planId = self.planId;
    }
    return planId;
  },
  set: undefined,
});
Object.defineProperty(prototype, "planIdFromItems", {
  get: function planIdFromItems() {
    return this.getCurrentSubscriptionPlanIdForGroup(Object.values(gesture));
  },
  set: undefined,
});
Object.defineProperty(prototype, "premiumPlanIdFromItems", {
  get: function premiumPlanIdFromItems() {
    items = [...closure_1_12];
    return this.getCurrentSubscriptionPlanIdForGroup(items);
  },
  set: undefined,
});
Object.defineProperty(prototype, "isPurchasedViaDesktop", {
  get: function isPurchasedViaDesktop() {
    return null == this.paymentGateway;
  },
  set: undefined,
});
Object.defineProperty(prototype, "isPurchasedViaAppleGeneric", {
  get: function isPurchasedViaAppleGeneric() {
    return this.paymentGateway === constants.APPLE_PARTNER || this.isACOM;
  },
  set: undefined,
});
Object.defineProperty(prototype, "isPurchasedViaApple", {
  get: function isPurchasedViaApple() {
    return this.paymentGateway === constants.APPLE || this.isACOM;
  },
  set: undefined,
});
Object.defineProperty(prototype, "isPurchasedViaGoogle", {
  get: function isPurchasedViaGoogle() {
    return this.paymentGateway === constants.GOOGLE;
  },
  set: undefined,
});
Object.defineProperty(prototype, "isPurchasedExternally", {
  get: function isPurchasedExternally() {
    return this.isPurchasedViaApple || this.isPurchasedViaGoogle;
  },
  set: undefined,
});
Object.defineProperty(prototype, "isOnPlatformMatchingExternalPaymentGateway", {
  get: function isOnPlatformMatchingExternalPaymentGateway() {
    let isPurchasedViaApple = this.isPurchasedViaApple;
    if (isPurchasedViaApple) {
      isPurchasedViaApple = require("PlatformUtils").isIOS();
      const obj = require("PlatformUtils");
    }
    if (!isPurchasedViaApple) {
      let isPurchasedViaGoogle = this.isPurchasedViaGoogle;
      if (isPurchasedViaGoogle) {
        isPurchasedViaGoogle = require("BillingPlatformUtils").isGooglePlayBillingSupported();
        const obj2 = require("BillingPlatformUtils");
      }
      isPurchasedViaApple = isPurchasedViaGoogle;
    }
    return isPurchasedViaApple;
  },
  set: undefined,
});
Object.defineProperty(prototype, "hasExternalPlanChange", {
  get: function hasExternalPlanChange() {
    const self = this;
    let isPurchasedExternally = this.isPurchasedExternally;
    if (isPurchasedExternally) {
      isPurchasedExternally = null != self.renewalMutations;
    }
    if (isPurchasedExternally) {
      isPurchasedExternally = self.paymentGatewayPlanId !== self.renewalMutations.paymentGatewayPlanId;
    }
    return isPurchasedExternally;
  },
  set: undefined,
});
Object.defineProperty(prototype, "hasPremiumNitroMonthly", {
  get: function hasPremiumNitroMonthly() {
    items = this.items;
    return null != items.find((planId) => planId.planId === PREMIUM_MONTH_TIER_2.PREMIUM_MONTH_TIER_2);
  },
  set: undefined,
});
Object.defineProperty(prototype, "isBoostOnly", {
  get: function isBoostOnly() {
    items = this.items;
    return items.every((planId) => {
      items = [,];
      ({ PREMIUM_MONTH_GUILD: arr[0], PREMIUM_YEAR_GUILD: arr[1] } = closure_1_14);
      return items.includes(planId.planId);
    });
  },
  set: undefined,
});
Object.defineProperty(prototype, "isPausedOrPausePending", {
  get: function isPausedOrPausePending() {
    const ALL_PAUSE = constants3.ALL_PAUSE;
    return ALL_PAUSE.has(this.status);
  },
  set: undefined,
});
Object.defineProperty(prototype, "isPaused", {
  get: function isPaused() {
    return this.status === constants2.PAUSED;
  },
  set: undefined,
});
Object.defineProperty(prototype, "isPausedForFractionalPremium", {
  get: function isPausedForFractionalPremium() {
    let tmp = this.status === constants2.PAUSED;
    if (tmp) {
      tmp = this.pauseReason === constants5.FRACTIONAL_PREMIUM;
    }
    return tmp;
  },
  set: undefined,
});
Object.defineProperty(prototype, "isPausedAllowsUpdatesButNotResume", {
  get: function isPausedAllowsUpdatesButNotResume() {
    let hasItem = this.status === constants2.PAUSED;
    if (hasItem) {
      const CAN_MAKE_SUBSCRIPTION_UPDATES = constants6.CAN_MAKE_SUBSCRIPTION_UPDATES;
      hasItem = CAN_MAKE_SUBSCRIPTION_UPDATES.has(tmp.pauseReason);
    }
    return hasItem;
  },
  set: undefined,
});
Object.defineProperty(prototype, "isPausedAllowsResumeButNotUpdates", {
  get: function isPausedAllowsResumeButNotUpdates() {
    const self = this;
    let tmp = this.status === constants2.PAUSED;
    if (tmp) {
      let tmp3 = null === self.pauseReason;
      if (!tmp3) {
        const CAN_MAKE_SUBSCRIPTION_UPDATES = constants6.CAN_MAKE_SUBSCRIPTION_UPDATES;
        tmp3 = !CAN_MAKE_SUBSCRIPTION_UPDATES.has(self.pauseReason);
      }
      tmp = tmp3;
    }
    return tmp;
  },
  set: undefined,
});
Object.defineProperty(prototype, "isEnded", {
  get: function isEnded() {
    return this.status === constants2.ENDED;
  },
  set: undefined,
});
Object.defineProperty(prototype, "endedAt", {
  get: function endedAt() {
    let self = this;
    if (this.status !== constants2.ENDED) {
      return null;
    } else {
      const metadata = self.metadata;
      let ended_at;
      if (metadata != null) {
        ended_at = metadata.ended_at;
      }
      if (null != ended_at) {
        const _Date = Date;
        self = new Date(self.metadata.ended_at);
        let currentPeriodEnd = self;
      } else {
        currentPeriodEnd = self.currentPeriodEnd;
      }
    }
  },
  set: undefined,
});
Object.defineProperty(prototype, "isActive", {
  get: function isActive() {
    return this.status === constants2.ACTIVE;
  },
  set: undefined,
});
Object.defineProperty(prototype, "statusAllowsPerks", {
  get: function statusAllowsPerks() {
    const ALLOW_PERKS = constants3.ALLOW_PERKS;
    return ALLOW_PERKS.has(this.status);
  },
  set: undefined,
});
Object.defineProperty(prototype, "hasActiveTrial", {
  get: function hasActiveTrial() {
    const self = this;
    let tmp = null != this.trialId && null != self.trialEndsAt;
    if (tmp) {
      const _Date = Date;
      const date = new Date();
      tmp = date < self.trialEndsAt;
    }
    return tmp;
  },
  set: undefined,
});
Object.defineProperty(prototype, "hasActiveDiscount", {
  get: function hasActiveDiscount() {
    const self = this;
    if (null == this.metadata) {
      return false;
    } else {
      const active_discount_expires_at = self.metadata.active_discount_expires_at;
      let tmp = null != self.metadata.active_discount_id && null != active_discount_expires_at;
      if (tmp) {
        const _Date = Date;
        const date = new Date();
        const _Date2 = Date;
        const date1 = new Date(active_discount_expires_at);
        tmp = date <= date1;
      }
      return tmp;
    }
  },
  set: undefined,
});
Object.defineProperty(prototype, "premiumSince", {
  get: function premiumSince() {
    let createdAt = this.streakStartedAt;
    if (createdAt == null) {
      createdAt = this.createdAt;
    }
    return createdAt;
  },
  set: undefined,
});
Object.defineProperty(prototype, "hasAnyPremiumNitro", {
  get: function hasAnyPremiumNitro() {
    items = this.items;
    return items.some((planId) => set.has(planId.planId));
  },
  set: undefined,
});
Object.defineProperty(prototype, "hasAnyPremiumGroup", {
  get: function hasAnyPremiumGroup() {
    items = this.items;
    return items.some((planId) => planId.planId === constants.PREMIUM_GROUP_MONTH);
  },
  set: undefined,
});
prototype["hasPremiumAtLeast"] = function hasPremiumAtLeast(TIER_2) {
  closure_0 = TIER_2;
  let someResult = this.isPremium;
  if (someResult) {
    items = this.items;
    someResult = items.some((item) =>
      PremiumTypeUtils.isPremiumAtLeast(dependencyMap[item.planId].premiumType, closure_0),
    );
  }
  return someResult;
};
const size = fn(2);
const result = size.fileFinishedImporting("records/SubscriptionRecord.tsx");

export default SubscriptionRecord;
export { SubscriptionRecord };
