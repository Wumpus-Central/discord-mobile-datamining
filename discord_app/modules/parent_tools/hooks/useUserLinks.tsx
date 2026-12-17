// discord_app/modules/parent_tools/hooks/useUserLinks.tsx
import useStateFromStores from "../../../../discord_common/js/packages/flux/useStateFromStores.tsx";
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup.tsx";
import useSubscriptionParentalConsentEnabledDefault from "useSubscriptionParentalConsentEnabled.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";
import FamilyCenterStore from "../FamilyCenterStore.tsx";

const require = globalThis.__r;

require = fn;
const FamilyCenterConstants = fn(8430);
({
  ACCEPTED_LINK_REQUEST_TIMESTAMP_FORMATTER: closure_6,
  FAMILY_CENTER_REQUEST_QR_CODE_URL: metroImportDefault,
  MAX_PARENT_TO_TEEN_ACTIVE_CONNECTIONS: closure_8,
  MAX_TEEN_TO_PARENT_ACTIVE_CONNECTIONS: closure_9,
  PENDING_LINK_REQUEST_TIMESTAMP_FORMATTER: closure_10,
  UserLinkStatus: closure_11,
  UserLinkType: closure_12,
} = FamilyCenterConstants);
const size = fn(2);
let result = size.fileFinishedImporting("modules/parent_tools/hooks/useUserLinks.tsx");

export function useUserIdsForLinkStatus(arg0) {
  _require = arg0;
  items = [FamilyCenterStore];
  const stateFromStores = require("useStateFromStores").useStateFromStores(items, () => linkedUsers.getLinkedUsers());
  const items1 = [stateFromStores, arg0];
  return noop.useMemo(() => {
    const values = Object.values(stateFromStores);
    const found = values.filter((link_status) => {
      let tmp = null != link_status;
      if (tmp) {
        tmp = link_status.link_status === ACTIVE;
      }
      return tmp;
    });
    const sorted = found.sort((updated_at, updated_at2) => {
      const time = new Date(updated_at.updated_at).getTime();
      const date = new Date(updated_at.updated_at);
      return time - new Date(updated_at2.updated_at).getTime();
    });
    const mapped = sorted.map((user_id) => user_id.user_id);
    return mapped.filter((item) => null != item);
  }, items1);
}
export function useUsersForLinkStatus(PENDING) {
  closure_129_0 = PENDING;
  items = [FamilyCenterStore];
  const stateFromStores = require("useStateFromStores").useStateFromStores(items, () => linkedUsers.getLinkedUsers());
  closure_129_1 = stateFromStores;
  const items1 = [stateFromStores, PENDING];
  _require = noop.useMemo(() => {
    const values = Object.values(stateFromStores);
    const found = values.filter((link_status) => {
      let tmp = null != link_status;
      if (tmp) {
        tmp = link_status.link_status === ACTIVE;
      }
      return tmp;
    });
    const sorted = found.sort((updated_at, updated_at2) => {
      const time = new Date(updated_at.updated_at).getTime();
      const date = new Date(updated_at.updated_at);
      return time - new Date(updated_at2.updated_at).getTime();
    });
    const mapped = sorted.map((user_id) => user_id.user_id);
    return mapped.filter((item) => null != item);
  }, items1);
  const obj = require("useStateFromStores");
  const items2 = [UserStore];
  const stateFromStoresArray = require("useStateFromStores").useStateFromStoresArray(items2, () =>
    closure_0.map((item) => user.getUser(item)),
  );
  return stateFromStoresArray.filter((item) => null != item);
}
export function useActiveLinkUserIds() {
  const ACTIVE = constants.ACTIVE;
  items = [FamilyCenterStore];
  const stateFromStores = ACTIVE(563).useStateFromStores(items, () => linkedUsers.getLinkedUsers());
  const items1 = [stateFromStores, ACTIVE];
  return noop.useMemo(() => {
    const values = Object.values(stateFromStores);
    const found = values.filter((link_status) => {
      let tmp = null != link_status;
      if (tmp) {
        tmp = link_status.link_status === ACTIVE;
      }
      return tmp;
    });
    const sorted = found.sort((updated_at, updated_at2) => {
      const time = new Date(updated_at.updated_at).getTime();
      const date = new Date(updated_at.updated_at);
      return time - new Date(updated_at2.updated_at).getTime();
    });
    const mapped = sorted.map((user_id) => user_id.user_id);
    return mapped.filter((item) => null != item);
  }, items1);
}
export function getActiveLinkUserIds() {
  const values = Object.values(FamilyCenterStore.getLinkedUsers());
  const found = values.filter((link_status) => {
    let tmp = null != link_status;
    if (tmp) {
      tmp = link_status.link_status === constants.ACTIVE;
    }
    return tmp;
  });
  const sorted = found.sort((updated_at, updated_at2) => {
    const time = new Date(updated_at.updated_at).getTime();
    const date = new Date(updated_at.updated_at);
    return time - new Date(updated_at2.updated_at).getTime();
  });
  const mapped = sorted.map((user_id) => user_id.user_id);
  return mapped.filter((item) => null != item);
}
export function useActiveLinkUsers() {
  const ACTIVE = constants.ACTIVE;
  _require = undefined;
  closure_129_0 = ACTIVE;
  items = [FamilyCenterStore];
  const stateFromStores = require("useStateFromStores").useStateFromStores(items, () => linkedUsers.getLinkedUsers());
  closure_129_1 = stateFromStores;
  const items1 = [stateFromStores, ACTIVE];
  _require = noop.useMemo(() => {
    const values = Object.values(stateFromStores);
    const found = values.filter((link_status) => {
      let tmp = null != link_status;
      if (tmp) {
        tmp = link_status.link_status === ACTIVE;
      }
      return tmp;
    });
    const sorted = found.sort((updated_at, updated_at2) => {
      const time = new Date(updated_at.updated_at).getTime();
      const date = new Date(updated_at.updated_at);
      return time - new Date(updated_at2.updated_at).getTime();
    });
    const mapped = sorted.map((user_id) => user_id.user_id);
    return mapped.filter((item) => null != item);
  }, items1);
  const obj = require("useStateFromStores");
  const items2 = [UserStore];
  const stateFromStoresArray = require("useStateFromStores").useStateFromStoresArray(items2, () =>
    closure_0.map((item) => user.getUser(item)),
  );
  return stateFromStoresArray.filter((item) => null != item);
}
export function useHasActiveLinks() {
  const ACTIVE = constants.ACTIVE;
  items = [FamilyCenterStore];
  const stateFromStores = ACTIVE(563).useStateFromStores(items, () => linkedUsers.getLinkedUsers());
  const items1 = [stateFromStores, ACTIVE];
  return (
    noop.useMemo(() => {
      const values = Object.values(stateFromStores);
      const found = values.filter((link_status) => {
        let tmp = null != link_status;
        if (tmp) {
          tmp = link_status.link_status === ACTIVE;
        }
        return tmp;
      });
      const sorted = found.sort((updated_at, updated_at2) => {
        const time = new Date(updated_at.updated_at).getTime();
        const date = new Date(updated_at.updated_at);
        return time - new Date(updated_at2.updated_at).getTime();
      });
      const mapped = sorted.map((user_id) => user_id.user_id);
      return mapped.filter((item) => null != item);
    }, items1).length > 0
  );
}
export function useHasActiveParentLinks() {
  items = [FamilyCenterStore];
  stateFromStores = stateFromStores(563).useStateFromStores(items, () => linkedUsers.getLinkedUsers());
  const items1 = [stateFromStores];
  return noop.useMemo(() => {
    const values = Object.values(stateFromStores);
    return values.some((link_status) => {
      let tmp = null != link_status;
      if (tmp) {
        tmp = link_status.link_status === constants.ACTIVE;
      }
      if (tmp) {
        tmp = link_status.link_type === constants2.PARENT;
      }
      return tmp;
    });
  }, items1);
}
export function useHasActiveTeenLinks() {
  items = [FamilyCenterStore];
  stateFromStores = stateFromStores(563).useStateFromStores(items, () => linkedUsers.getLinkedUsers());
  const items1 = [stateFromStores];
  return noop.useMemo(() => {
    const values = Object.values(stateFromStores);
    return values.some((link_status) => {
      let tmp = null != link_status;
      if (tmp) {
        tmp = link_status.link_status === constants.ACTIVE;
      }
      if (tmp) {
        tmp = link_status.link_type === constants2.CHILD;
      }
      return tmp;
    });
  }, items1);
}
export function useUserQRLinkUrl() {
  items = [FamilyCenterStore];
  const stateFromStores = useStateFromStores.useStateFromStores(items, () => linkCode.getLinkCode());
  const items1 = [UserStore];
  const stateFromStores1 = useStateFromStores.useStateFromStores(items1, () => currentUser.getCurrentUser());
  let tmp3 = null;
  if (null != stateFromStores) {
    tmp3 = null;
    if (null != stateFromStores1) {
      tmp3 = metroImportDefault(stateFromStores1.id, stateFromStores);
    }
  }
  return tmp3;
}
export function useHasMaxConnections() {
  let stateFromStores;
  let tmp = useIsInAdultAgeGroupDefault();
  items = [FamilyCenterStore];
  stateFromStores = stateFromStores(563).useStateFromStores(items, () => linkedUsers.getLinkedUsers());
  const items1 = [stateFromStores];
  const ACTIVE = constants.ACTIVE;
  closure_129_0 = ACTIVE;
  const memo = noop.useMemo(() => {
    const values = Object.values(stateFromStores);
    return values.some((link_status) => {
      let tmp = null != link_status;
      if (tmp) {
        tmp = link_status.link_status === constants.ACTIVE;
      }
      if (tmp) {
        tmp = link_status.link_type === constants2.CHILD;
      }
      return tmp;
    });
  }, items1);
  const obj = stateFromStores(563);
  const items2 = [FamilyCenterStore];
  const stateFromStores1 = stateFromStores(563).useStateFromStores(items2, () => linkedUsers.getLinkedUsers());
  closure_129_1 = stateFromStores1;
  const items3 = [stateFromStores1, ACTIVE];
  if (!tmp) {
    if (!memo) {
      let tmp5 = closure_9;
    }
    return arr5.length >= tmp5;
  }
  tmp5 = closure_8;
}
export function usePendingRequestCount() {
  items = [UserStore];
  stateFromStores = stateFromStores(563).useStateFromStores(items, () => currentUser.getCurrentUser());
  stateFromStores(563);
  [][0] = FamilyCenterStore;
  let num = 0;
  if (null != stateFromStores) {
    const _Object = Object;
    const values = Object.values(tmp3);
    num = values.filter((link_status) => {
      let tmp = null != link_status;
      if (tmp) {
        tmp = link_status.link_status === constants.PENDING;
      }
      if (tmp) {
        tmp = stateFromStores.id !== link_status.requestor_id;
      }
      return tmp;
    }).length;
  }
  return num;
}
export function useRequiresParentalConsent(id) {
  items = [FamilyCenterStore];
  let tmp = null != id;
  if (tmp) {
    const tmp2 = obj.useStateFromStores(items, () => linkedUsers.getLinkedUsers())[id];
    let flag;
    if (tmp2 != null) {
      flag = tmp2.teen_requires_parental_consent;
    }
    if (flag == null) {
      flag = false;
    }
    tmp = flag;
  }
  return tmp;
}
export function useAcceptedRequestsCount() {
  const ACTIVE = constants.ACTIVE;
  items = [FamilyCenterStore];
  const stateFromStores = ACTIVE(563).useStateFromStores(items, () => linkedUsers.getLinkedUsers());
  const items1 = [stateFromStores, ACTIVE];
  return noop.useMemo(() => {
    const values = Object.values(stateFromStores);
    const found = values.filter((link_status) => {
      let tmp = null != link_status;
      if (tmp) {
        tmp = link_status.link_status === ACTIVE;
      }
      return tmp;
    });
    const sorted = found.sort((updated_at, updated_at2) => {
      const time = new Date(updated_at.updated_at).getTime();
      const date = new Date(updated_at.updated_at);
      return time - new Date(updated_at2.updated_at).getTime();
    });
    const mapped = sorted.map((user_id) => user_id.user_id);
    return mapped.filter((item) => null != item);
  }, items1).length;
}
export function useActivityWindowTimeStamp(activityWindowTimestampFormatter) {
  _require = activityWindowTimestampFormatter;
  const tmp2 = useSubscriptionParentalConsentEnabledDefault();
  importDefault = require("useSelectedTeen").useSelectedTeenId();
  const obj = require("useSelectedTeen");
  items = [FamilyCenterStore];
  const stateFromStores = require("useStateFromStores").useStateFromStores(items, () => {
    let rangeStartTimestamp = null;
    if (null != closure_1) {
      rangeStartTimestamp = FamilyCenterStore.getRangeStartTimestamp();
    }
    return rangeStartTimestamp;
  });
  let result = null;
  if (null != stateFromStores) {
    const _Date = Date;
    const date = new Date(stateFromStores);
    let num = 7;
    const time = date.getTime();
    if (tmp2) {
      num = tmp3(8496).ACTIVITY_WINDOW_DAYS;
    }
    result = tmp3(8496).formatUserActivityTimestamp(time, () => closure_0, num);
    const tmp3Result = tmp3(8496);
  }
  return result;
}
export function useLinkTimestampText(id, status) {
  _require = id;
  items = [FamilyCenterStore];
  const stateFromStores = require("useStateFromStores").useStateFromStores(items, () =>
    FamilyCenterStore.getLinkTimestamp(closure_0),
  );
  if (null == stateFromStores) {
    return null;
  } else {
    const _Date = Date;
    tmp(8496).formatLinkTimestamp(Date.parse(stateFromStores), status === constants.PENDING ? closure_10 : closure_6);
    const tmpResult = tmp(8496);
  }
  const obj = require("useStateFromStores");
  tmp = _require;
}
