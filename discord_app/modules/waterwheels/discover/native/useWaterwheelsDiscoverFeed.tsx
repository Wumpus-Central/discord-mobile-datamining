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
  EMPTY_DISCOVER_SNAPSHOT = EMPTY_DISCOVER_SNAPSHOT(504).useStateFromStores(items, () =>
    discoverSnapshot.getDiscoverSnapshot(),
  );
  if (!arg0) {
    EMPTY_DISCOVER_SNAPSHOT = tmp(8995).EMPTY_DISCOVER_SNAPSHOT;
  }
  const tmp3 = useWaterwheelsCardEligibilityDefault();
  importDefault = tmp3;
  const items1 = [EMPTY_DISCOVER_SNAPSHOT, tmp3];
  const memo = noop.useMemo(
    () =>
      WaterwheelsDiscoverFeedState.selectWaterwheelsDiscoverEntries(EMPTY_DISCOVER_SNAPSHOT, (layout) => {
        let tmp = "carousel" !== layout.layout.type;
        if (tmp) {
          tmp = closure_1_1(layout);
        }
        return tmp;
      }),
    items1,
  );
  const tmp5 = useWaterwheelsDiscoverGameMetadataDefault(EMPTY_DISCOVER_SNAPSHOT.loadId, memo);
  const tmp6 = _slicedToArray(noop.useState(null), 2);
  const first = tmp6[0];
  let tmp8 = tmp5;
  if (!tmp5) {
    tmp8 = !EMPTY_DISCOVER_SNAPSHOT.hasSnapshot;
  }
  if (!tmp8) {
    tmp8 = !arg0;
  }
  let tmp9 = !tmp8;
  if (tmp8) {
    tmp9 = null != first && first.snapshot === EMPTY_DISCOVER_SNAPSHOT && first.entries === memo;
    const tmp10 = null != first && first.snapshot === EMPTY_DISCOVER_SNAPSHOT && first.entries === memo;
  }
  if (!tmp9) {
    const obj2 = { snapshot: EMPTY_DISCOVER_SNAPSHOT, entries: memo };
    tmp6[1](obj2);
  }
  let tmp12 = EMPTY_DISCOVER_SNAPSHOT;
  if (!tmp8) {
    let snapshot;
    if (first != null) {
      snapshot = first.snapshot;
    }
    if (snapshot == null) {
      snapshot = EMPTY_DISCOVER_SNAPSHOT;
    }
    tmp12 = snapshot;
  }
  let arr3 = memo;
  if (!tmp8) {
    let entries;
    if (first != null) {
      entries = first.entries;
    }
    if (entries == null) {
      entries = memo;
    }
    arr3 = entries;
  }
  const obj3 = { snapshot: tmp12, entries: arr3, status: null, retry: null };
  if (tmp5) {
    let str2 = tmp(18590).getWaterwheelsDiscoverFeedStatus(tmp12, arr3.length);
    const tmpResult = tmp(18590);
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
              const obj = enabled(18590);
              obj2.hasRequestInFlight = visible(8998).hasDiscoverRequestInFlight();
              obj2.isPickerOpen = InterestPickerSessionStore.isPickerOpen();
              if (obj.shouldRequestWaterwheelsDiscover(obj2)) {
                const dehydrated = visible(8998).fetchDehydrated();
                const tmp2Result = visible(8998);
              }
              const obj3 = visible(8998);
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
