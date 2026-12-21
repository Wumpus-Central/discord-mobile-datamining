// discord_app/modules/waterwheels/discover/native/useWaterwheelsDiscoverFeed.tsx
import DiscoverRequestState from "../../../icymi/DiscoverRequestState.tsx";
import ICYMIActionCreatorsDefault from "../../../icymi/ICYMIActionCreators.tsx";
import useWaterwheelsCardEligibilityDefault from "../../cards/native/useWaterwheelsCardEligibility.tsx";
import WaterwheelsDiscoverFeedState from "../WaterwheelsDiscoverFeedState.tsx";
import useWaterwheelsDiscoverGameMetadataDefault from "useWaterwheelsDiscoverGameMetadata.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ApexExperimentStore from "../../../experiments/apex/ApexExperimentStore.tsx";
import ICYMIStore from "../../../icymi/ICYMIStore.tsx";
import AuthenticationStore from "../../../../stores/AuthenticationStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";
import InterestPickerSessionStore from "../../interest/InterestPickerSessionStore.tsx";

const require = globalThis.__r;

require = fn;
function retryWaterwheelsDiscover() {
  let isPickerOpenResult = InterestPickerSessionStore.isPickerOpen();
  if (!isPickerOpenResult) {
    isPickerOpenResult = ICYMIActionCreatorsDefault.hasDiscoverRequestInFlight();
  }
  if (!isPickerOpenResult) {
    const dehydrated = ICYMIActionCreatorsDefault.fetchDehydrated();
  }
}
const size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/useWaterwheelsDiscoverFeed.tsx");

export default function useWaterwheelsDiscoverFeed(arg0) {
  items = [ICYMIStore, ApexExperimentStore, AuthenticationStore, UserStore];
  const stateFromStoresObject = storeSnapshot(504).useStateFromStoresObject(items, () => {
    const obj = {
      storeSnapshot: ICYMIStore.getDiscoverSnapshot(),
      storeSlot: ICYMIStore.getDiscoverAnnouncementSlot(),
      announcementEnabled: storeSnapshot(dependencyMap[9]).getDiscoverAnnouncementEnabled("WaterwheelsDiscoverFeed"),
    };
    return obj;
  });
  ({ storeSnapshot, storeSlot, announcementEnabled } = stateFromStoresObject);
  if (!arg0) {
    storeSnapshot = tmp(9068).EMPTY_DISCOVER_SNAPSHOT;
  }
  let tmp4 = null;
  if (arg0) {
    tmp4 = storeSlot;
  }
  const tmp5 = useWaterwheelsCardEligibilityDefault();
  importDefault = tmp5;
  const items1 = [storeSnapshot, tmp5];
  const memo = noop.useMemo(
    () =>
      WaterwheelsDiscoverFeedState.selectWaterwheelsDiscoverEntries(storeSnapshot, (layout) => {
        let tmp = "carousel" !== layout.layout.type;
        if (tmp) {
          tmp = closure_1_1(layout);
        }
        return tmp;
      }),
    items1,
  );
  const tmp7 = useWaterwheelsDiscoverGameMetadataDefault(storeSnapshot.loadId, memo);
  const tmp8 = _slicedToArray(noop.useState(null), 2);
  const first = tmp8[0];
  let tmp10 = tmp7;
  if (!tmp7) {
    tmp10 = !storeSnapshot.hasSnapshot;
  }
  if (!tmp10) {
    tmp10 = !arg0;
  }
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = null != first && first.snapshot === storeSnapshot && first.entries === memo && first.slot === tmp4;
    const tmp12 = null != first && first.snapshot === storeSnapshot && first.entries === memo && first.slot === tmp4;
  }
  if (!tmp11) {
    const obj2 = { snapshot: storeSnapshot, entries: memo, slot: tmp4 };
    tmp8[1](obj2);
  }
  let tmp14 = storeSnapshot;
  if (!tmp10) {
    let snapshot;
    if (first != null) {
      snapshot = first.snapshot;
    }
    if (snapshot == null) {
      snapshot = storeSnapshot;
    }
    tmp14 = snapshot;
  }
  let arr3 = memo;
  if (!tmp10) {
    let entries;
    if (first != null) {
      entries = first.entries;
    }
    if (entries == null) {
      entries = memo;
    }
    arr3 = entries;
  }
  if (!tmp10) {
    let slot;
    if (first != null) {
      slot = first.slot;
    }
    tmp4 = slot;
  }
  const obj3 = { snapshot: tmp14, announcementSlot: null, entries: null, status: null, retry: null };
  let tmp18 = null;
  if (null != tmp4) {
    tmp18 = null;
    if ((null != tmp4.announcement) === announcementEnabled) {
      tmp18 = tmp4;
    }
  }
  obj3.announcementSlot = tmp18;
  obj3.entries = arr3;
  if (tmp7) {
    let str2 = tmp(18922).getWaterwheelsDiscoverFeedStatus(tmp14, arr3.length);
    const tmpResult = tmp(18922);
  } else {
    str2 = "loading";
    if (null != first) {
      str2 = "loading";
    }
  }
  obj3.status = str2;
  obj3.retry = retryWaterwheelsDiscover;
  return obj3;
}
export { retryWaterwheelsDiscover };
export function useWaterwheelsDiscoverInitialRequest(enabled, visible, snapshot) {
  _require = enabled;
  closure_1 = visible;
  dependencyMap = snapshot;
  items = [InterestPickerSessionStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () =>
    InterestPickerSessionStore.isPickerOpen(),
  );
  noop.useRef(false);
  const items1 = [enabled, visible];
  const effect = noop.useEffect(() => {
    if (closure_1) {
      if (closure_0) {
        if (!ref.current) {
          tmp3.current = true;
          discoverSnapshot = ICYMIStore.getDiscoverSnapshot();
          const _Date = Date;
          const timestamp = Date.now();
          let canAutoRetryDiscoverResult = "error" === discoverSnapshot.status;
          if (canAutoRetryDiscoverResult) {
            canAutoRetryDiscoverResult = ICYMIActionCreatorsDefault.canAutoRetryDiscover();
          }
          if (!canAutoRetryDiscoverResult) {
            let hasSnapshot = discoverSnapshot.hasSnapshot;
            if (hasSnapshot) {
              hasSnapshot = "success" === discoverSnapshot.status;
            }
            if (hasSnapshot) {
              let tmp12 = null == discoverSnapshot.loadedAt;
              if (!tmp12) {
                const diff = timestamp - discoverSnapshot.loadedAt;
                tmp12 = diff >= DiscoverRequestState.DISCOVER_SNAPSHOT_MAX_AGE_MS;
              }
              hasSnapshot = tmp12;
            }
            canAutoRetryDiscoverResult = hasSnapshot;
          }
          if (canAutoRetryDiscoverResult) {
            canAutoRetryDiscoverResult =
              null == discoverSnapshot.retryAfterAt || timestamp >= discoverSnapshot.retryAfterAt;
            const tmp17 = null == discoverSnapshot.retryAfterAt || timestamp >= discoverSnapshot.retryAfterAt;
          }
          if (canAutoRetryDiscoverResult) {
            canAutoRetryDiscoverResult = !InterestPickerSessionStore.isPickerOpen();
          }
          if (canAutoRetryDiscoverResult) {
            canAutoRetryDiscoverResult = !ICYMIActionCreatorsDefault.hasDiscoverRequestInFlight();
          }
          if (canAutoRetryDiscoverResult) {
            const dehydrated = ICYMIActionCreatorsDefault.fetchDehydrated();
          }
        }
      }
    } else {
      ref.current = false;
    }
  }, items1);
  const items2 = [enabled, visible, snapshot, stateFromStores];
  const effect1 = noop.useEffect(() => {
    if (enabled) {
      if (visible) {
        if ("idle" === snapshot.status) {
          if (!InterestPickerSessionStore.isPickerOpen()) {
            function requestWhenReady() {
              const obj2 = {
                enabled,
                visible,
                snapshot: discoverSnapshot.getDiscoverSnapshot(),
                hasRequestInFlight: null,
                isPickerOpen: null,
              };
              const obj = enabled(18922);
              obj2.hasRequestInFlight = visible(9071).hasDiscoverRequestInFlight();
              obj2.isPickerOpen = InterestPickerSessionStore.isPickerOpen();
              if (obj.shouldRequestWaterwheelsDiscover(obj2)) {
                const dehydrated = visible(9071).fetchDehydrated();
                const tmp2Result = visible(9071);
              }
              const obj3 = visible(9071);
            }
            const result = ICYMIActionCreatorsDefault.subscribeDiscoverRequests(requestWhenReady);
            let obj3 = {
              enabled: tmp,
              visible: tmp2,
              snapshot: ICYMIStore.getDiscoverSnapshot(),
              hasRequestInFlight: null,
              isPickerOpen: null,
            };
            let obj2 = WaterwheelsDiscoverFeedState;
            obj3.hasRequestInFlight = ICYMIActionCreatorsDefault.hasDiscoverRequestInFlight();
            obj3.isPickerOpen = InterestPickerSessionStore.isPickerOpen();
            if (obj2.shouldRequestWaterwheelsDiscover(obj3)) {
              let dehydrated = ICYMIActionCreatorsDefault.fetchDehydrated();
              const tmp4Result = ICYMIActionCreatorsDefault;
            }
            return result;
          }
        }
      }
    }
  }, items2);
}
