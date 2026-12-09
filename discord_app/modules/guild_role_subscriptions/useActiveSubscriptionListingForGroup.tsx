// discord_app/modules/guild_role_subscriptions/useActiveSubscriptionListingForGroup.tsx
import SubscriptionPlanActionCreators from "../../actions/SubscriptionPlanActionCreators.tsx";
import subscriptionUtils from "subscriptionUtils.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import noop from "../../../_runtime/metro/00019__.js";
import SubscriptionPlanStore from "../../stores/billing/SubscriptionPlanStore.tsx";
import SubscriptionStore from "../../stores/billing/SubscriptionStore.tsx";
import GuildRoleSubscriptionsStore from "GuildRoleSubscriptionsStore.tsx";

const require = globalThis.__r;

require = fn;
const weakMap = new WeakMap();
const size = fn(2);
let result = size.fileFinishedImporting("modules/guild_role_subscriptions/useActiveSubscriptionListingForGroup.tsx");

export default function useActiveSubscriptionListingForGroup(arg0) {
  _require = arg0;
  items = [nextPeriodEnd];
  stateFromStores = require("initialize").useStateFromStores(items, () => nextPeriodEnd.getSubscriptions());
  const tmp4 = first(
    noop.useState(() => Date.now()),
    2,
  );
  first = tmp4[0];
  noop = tmp4[1];
  const items1 = [stateFromStores, first];
  const memo = noop.useMemo(() => {
    if (null == stateFromStores) {
      const obj4 = { roleSubscriptionsByPlanIds: {}, nextPeriodEnd: null };
      return obj4;
    } else {
      value = weakMap.get(stateFromStores);
      if (null == value) {
        const _Date = Date;
        const timestamp = Date.now();
        const result = weakMap.set(stateFromStores, timestamp);
        value = timestamp;
      }
      const bound = Math.max(first, value);
      const _Object = Object;
      const values = Object.values(stateFromStores);
      const obj = {
        roleSubscriptionsByPlanIds: subscriptionUtils.getActiveRoleSubscriptionsByPlanId(values, bound),
        nextPeriodEnd: null,
      };
      obj.nextPeriodEnd = subscriptionUtils.getNextRoleSubscriptionPeriodEnd(values, bound);
      return obj;
    }
  }, items1);
  ({ roleSubscriptionsByPlanIds: SubscriptionPlanStore, nextPeriodEnd } = memo);
  const items2 = [nextPeriodEnd, first];
  const effect = noop.useEffect(() => {
    if (null != nextPeriodEnd) {
      const _Math = Math;
      const _Math2 = Math;
      const _Date = Date;
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => closure_1_3(Date.now()), Math.min(Math.max(tmp - Date.now(), 0), 2147483647));
      return () => clearTimeout(closure_0);
    }
  }, items2);
  let obj = require("initialize");
  let obj2 = noop;
  let tmp = _require;
  let tmp2 = stateFromStores;
  const items3 = [id];
  const activeSubscription = require("initialize").useStateFromStoresObject(items3, () => {
    let tmp2 = null;
    let subscriptionGroupListing = null;
    if (null != closure_0) {
      subscriptionGroupListing = GuildRoleSubscriptionsStore.getSubscriptionGroupListing(tmp3);
    }
    let prop;
    if (subscriptionGroupListing != null) {
      prop = subscriptionGroupListing.subscription_listings_ids;
    }
    if (prop == null) {
      prop = [];
    }
    for (const item10017 of prop) {
      let subscriptionListing = GuildRoleSubscriptionsStore.getSubscriptionListing(item10017);
      id = undefined;
      if (subscriptionListing != null) {
        id = subscriptionListing.subscription_plans[0].id;
      }
      if (null != id) {
        let tmp13 = SubscriptionPlanStore[tmp10];
        if (null != tmp13) {
          tmp2 = tmp13;
          let tmp = subscriptionListing;
          obj.return();
          break;
        }
        let obj2 = { activeSubscription: tmp2, activeSubscriptionListing: tmp };
        return obj2;
      }
      continue;
    }
  });
  const activeSubscriptionListing = activeSubscription.activeSubscriptionListing;
  let first1;
  if (activeSubscriptionListing != null) {
    first1 = activeSubscriptionListing.subscription_plans[0];
  }
  id = undefined;
  if (first1 != null) {
    id = first1.id;
  }
  let sku_id;
  if (first1 != null) {
    sku_id = first1.sku_id;
  }
  const obj3 = require("initialize");
  const items4 = [SubscriptionPlanStore];
  const activeSubscriptionPlanFromStore = tmp(tmp2[5]).useStateFromStores(items4, () => {
    value = null;
    if (null != id) {
      value = SubscriptionPlanStore.get(tmp);
    }
    return value;
  });
  let soft_deleted;
  if (activeSubscriptionListing != null) {
    soft_deleted = activeSubscriptionListing.soft_deleted;
  }
  const items5 = [activeSubscriptionPlanFromStore, sku_id, soft_deleted];
  const effect1 = obj2.useEffect(() => {
    let isFetchingForSKUResult = null != activeSubscriptionPlanFromStore;
    if (!isFetchingForSKUResult) {
      isFetchingForSKUResult = null == sku_id;
    }
    if (!isFetchingForSKUResult) {
      isFetchingForSKUResult = SubscriptionPlanStore.isFetchingForSKU(sku_id);
    }
    if (!isFetchingForSKUResult) {
      const obj = SubscriptionPlanActionCreators;
      const subscriptionPlansForSKU = obj.fetchSubscriptionPlansForSKU(sku_id, undefined, undefined, soft_deleted);
    }
  }, items5);
  return {
    activeSubscription: activeSubscription.activeSubscription,
    activeSubscriptionListing,
    activeSubscriptionPlanFromStore,
  };
}
