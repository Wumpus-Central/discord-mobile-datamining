// discord_app/modules/conjure/presence/conjurePreviewPresenceDisplay.tsx
import util from "../../../intl/index.native.tsx";
import hasFlagDefault from "../../activities/utils/hasFlag.tsx";
import conjureMessageAuthors from "../chat/conjureMessageAuthors.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import PresenceStore from "../../../stores/PresenceStore.tsx";
import SelfPresenceStore from "../../../stores/SelfPresenceStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjurePreviewPresenceStore from "ConjurePreviewPresenceStore.tsx";

const require = globalThis.__r;

require = fn;
const Constants = fn(1071);
({ ActivityFlags: closure_9, StatusTypes: closure_10 } = Constants);
let size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/presence/conjurePreviewPresenceDisplay.tsx");

export function getPreviewActivitySummary(details) {
  if (null != details.details) {
    if ("" !== details.details) {
      let name = details.details;
    }
    return name;
  }
  if (null != details.state) {
    if ("" !== details.state) {
      name = details.state;
    }
  }
  name = details.name;
}
export function getPreviewActivityPartyText(activity) {
  const party = activity.party;
  let size;
  if (party != null) {
    size = party.size;
  }
  let tmp2 = null;
  if (null != size) {
    tmp2 = null;
    if (size.length >= 2) {
      if (0 === size[1]) {
        const intl2 = util.intl;
        const obj2 = { count: null };
        size = size[0];
        obj2.count = size;
        let formatToPlainStringResult = intl2.formatToPlainString(util.t.IM4J4e, obj2);
      } else {
        const intl = util.intl;
        const obj = { count: null, max: null };
        [obj.count, obj.max] = size;
        formatToPlainStringResult = intl.formatToPlainString(util.t["u//9By"], obj);
      }
    }
  }
  return tmp2;
}
export function getPreviewActivityJoinSecret(activity) {
  const secrets = activity.secrets;
  let join;
  if (secrets != null) {
    join = secrets.join;
  }
  let tmp2 = null;
  if (typeof join === "string") {
    tmp2 = null;
    if (join.length > 0) {
      tmp2 = join;
    }
  }
  return tmp2;
}
export function hasPreviewActivityJoin(activity) {
  const secrets = activity.secrets;
  let join;
  if (secrets != null) {
    join = secrets.join;
  }
  let tmp2 = null;
  if (typeof join === "string") {
    tmp2 = null;
    if (join.length > 0) {
      tmp2 = join;
    }
  }
  let tmp3 = null != tmp2;
  if (!tmp3) {
    tmp3 = hasFlagDefault(activity, constants.JOIN);
  }
  return tmp3;
}
export function getPreviewActivityButtonUrls(activity) {
  const metadata = activity.metadata;
  let button_urls;
  if (metadata != null) {
    button_urls = metadata.button_urls;
  }
  if (Array.isArray(button_urls)) {
    let mapped = button_urls.map((item) => {
      let tmp;
      if (typeof item === "string") {
        tmp = item;
      }
      return tmp;
    });
  } else {
    mapped = [];
  }
  return mapped;
}
export function useConjurePreviewPresences(id, previewApplicationId) {
  _require = id;
  closure_1 = previewApplicationId;
  items = [memo];
  stateFromStores = require("initialize").useStateFromStores(items, () => memo.getId());
  let obj = require("initialize");
  const items1 = [UserStore];
  const stateFromStores1 = require("initialize").useStateFromStores(items1, () => currentUser.getCurrentUser());
  const obj2 = require("initialize");
  const items2 = [ConjurePreviewPresenceStore];
  const items3 = [previewApplicationId];
  const stateFromStores2 = require("initialize").useStateFromStores(
    items2,
    () => ConjurePreviewPresenceStore.getLocalActivity(closure_1),
    items3,
  );
  const obj3 = require("initialize");
  const items4 = [ConjurePreviewPresenceStore];
  const items5 = [previewApplicationId];
  const stateFromStores3 = require("initialize").useStateFromStores(
    items4,
    () => ConjurePreviewPresenceStore.getLocalUpdatedAt(closure_1),
    items5,
  );
  const obj4 = require("initialize");
  const items6 = [ConjurePreviewPresenceStore];
  const items7 = [id];
  const stateFromStores4 = require("initialize").useStateFromStores(
    items6,
    () => ConjurePreviewPresenceStore.getRemoteEntries(closure_0),
    items7,
  );
  const items8 = [stateFromStores, stateFromStores4];
  memo = stateFromStores4.useMemo(() => stateFromStores4.filter((userId) => userId.userId !== stateFromStores), items8);
  const items9 = [memo];
  const effect = stateFromStores4.useEffect(() => {
    for (const item10005 of memo) {
      let obj = conjureMessageAuthors;
      let messageAuthor = obj.requestMessageAuthor(item10005.userId);
      continue;
    }
  }, items9);
  const obj5 = require("initialize");
  const items10 = [UserStore];
  const items11 = [memo];
  const stateFromStoresArray = require("initialize").useStateFromStoresArray(
    items10,
    () => memo.map((userId) => user.getUser(userId.userId)),
    items11,
  );
  const items12 = [memo, stateFromStoresArray];
  const memo1 = stateFromStores4.useMemo(() => {
    items = [];
    for (let num = 0; num < memo.length; num = num + 1) {
      let tmp2 = stateFromStoresArray[num];
      if (null != tmp2) {
        let obj = { userId: memo[num].userId, user: tmp2, activity: memo[num].activity };
        let arr = items.push(obj);
      }
    }
    return items;
  }, items12);
  const obj7 = {
    currentUser: stateFromStores1,
    localActivity: stateFromStores2,
    localUpdatedAt: stateFromStores3,
    collaborators: memo1,
    hasAny: null,
  };
  let tmp9 = null != stateFromStores2;
  if (!tmp9) {
    tmp9 = memo1.length > 0;
  }
  obj7.hasAny = tmp9;
  return obj7;
}
export function useConjurePreviewTargetStatus(id, arg1, guild_id) {
  _require = id;
  closure_1 = arg1;
  dependencyMap = guild_id;
  items = [SelfPresenceStore, PresenceStore];
  const items1 = [guild_id, arg1, id];
  return require("initialize").useStateFromStoresObject(
    items,
    () => {
      if (null == closure_0) {
        return { status: null, streaming: false, isMobileOnline: false, isVROnline: false };
      } else if (closure_1) {
        const status = SelfPresenceStore.getStatus();
        const activities = SelfPresenceStore.getActivities();
        let tmp11 = null;
        if (status !== constants2.UNKNOWN) {
          tmp11 = status;
        }
        const obj2 = {
          status: tmp11,
          streaming: activities.some((type) => type.type === id(5788).ActivityTypes.STREAMING),
          isMobileOnline: false,
          isVROnline: false,
        };
        return obj2;
      } else {
        const status1 = PresenceStore.getStatus(closure_0, dependencyMap);
        const activities1 = PresenceStore.getActivities(closure_0, dependencyMap);
        let tmp6 = null;
        if (status1 !== constants2.UNKNOWN) {
          tmp6 = status1;
        }
        const obj3 = {
          status: tmp6,
          streaming: activities1.some((type) => type.type === id(5788).ActivityTypes.STREAMING),
          isMobileOnline: PresenceStore.isMobileOnline(closure_0),
          isVROnline: PresenceStore.isVROnline(closure_0),
        };
        return obj3;
      }
    },
    items1,
  );
}
