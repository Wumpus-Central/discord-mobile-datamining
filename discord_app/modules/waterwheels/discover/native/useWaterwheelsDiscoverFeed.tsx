// === Module 18249: useWaterwheelsDiscoverFeed ===

// Module 18249 (useWaterwheelsDiscoverFeed)
import ICYMIActionCreatorsDefault from "ICYMIActionCreators" /* 8886 */;
import useWaterwheelsCardEligibilityDefault from "useWaterwheelsCardEligibility" /* 18250 */;
import WaterwheelsDiscoverFeedState from "WaterwheelsDiscoverFeedState" /* 18255 */;
import noop from "module_19" /* 19 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1247 */;
import ICYMIStore from "ICYMIStore" /* 8874 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import UserStore from "UserStore" /* 1388 */;
import InterestPickerSessionStore from "InterestPickerSessionStore" /* 8887 */;

const require = globalThis.__r;

require = fn;
function requestWaterwheelsDiscover() {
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
  EMPTY_DISCOVER_SNAPSHOT = EMPTY_DISCOVER_SNAPSHOT(504).useStateFromStores(items, () => discoverSnapshot.getDiscoverSnapshot());
  if (!arg0) {
    EMPTY_DISCOVER_SNAPSHOT = tmp(8883).EMPTY_DISCOVER_SNAPSHOT;
  }
  const tmp3 = useWaterwheelsCardEligibilityDefault();
  importDefault = tmp3;
  const items1 = [EMPTY_DISCOVER_SNAPSHOT, tmp3];
  const memo = noop.useMemo(() => WaterwheelsDiscoverFeedState.selectWaterwheelsDiscoverEntries(EMPTY_DISCOVER_SNAPSHOT, (layout) => {
    let tmp = "carousel" !== layout.layout.type;
    if (tmp) {
      tmp = closure_1_1(layout);
    }
    return tmp;
  }), items1);
  const obj = EMPTY_DISCOVER_SNAPSHOT(504);
  const tmpResult = EMPTY_DISCOVER_SNAPSHOT(18255);
  return { snapshot: EMPTY_DISCOVER_SNAPSHOT, entries: memo, status: EMPTY_DISCOVER_SNAPSHOT(18255).getWaterwheelsDiscoverFeedStatus(EMPTY_DISCOVER_SNAPSHOT, memo.length), retry: requestWaterwheelsDiscover };
};
export function useWaterwheelsDiscoverInitialRequest(enabled, visible, snapshot) {
  _require = enabled;
  closure_1 = visible;
  dependencyMap = snapshot;
  items = [InterestPickerSessionStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => InterestPickerSessionStore.isPickerOpen());
  noop = noop.useRef(false);
  const items1 = [enabled, visible];
  const effect = noop.useEffect(() => {
    if (closure_1) {
      if (closure_0) {
        if (!ref.current) {
          tmp3.current = true;
          discoverSnapshot = ICYMIStore.getDiscoverSnapshot();
          const _Date = Date;
          const timestamp = Date.now();
          let hasSnapshot = discoverSnapshot.hasSnapshot;
          if (hasSnapshot) {
            hasSnapshot = "success" === discoverSnapshot.status;
          }
          if (hasSnapshot) {
            let tmp9 = null == discoverSnapshot.loadedAt;
            if (!tmp9) {
              tmp9 = timestamp - discoverSnapshot.loadedAt >= 1800000;
            }
            hasSnapshot = tmp9;
          }
          if (hasSnapshot) {
            hasSnapshot = null == discoverSnapshot.retryAfterAt || timestamp >= discoverSnapshot.retryAfterAt;
            const tmp11 = null == discoverSnapshot.retryAfterAt || timestamp >= discoverSnapshot.retryAfterAt;
          }
          if (hasSnapshot) {
            hasSnapshot = !InterestPickerSessionStore.isPickerOpen();
          }
          if (hasSnapshot) {
            hasSnapshot = !ICYMIActionCreatorsDefault.hasDiscoverRequestInFlight();
          }
          if (hasSnapshot) {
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
              const obj2 = { enabled, visible, snapshot: discoverSnapshot.getDiscoverSnapshot(), hasRequestInFlight: null, isPickerOpen: null };
              const obj = enabled(18255);
              obj2.hasRequestInFlight = visible(8886).hasDiscoverRequestInFlight();
              obj2.isPickerOpen = InterestPickerSessionStore.isPickerOpen();
              if (obj.shouldRequestWaterwheelsDiscover(obj2)) {
                const dehydrated = visible(8886).fetchDehydrated();
                const tmp2Result = visible(8886);
              }
              const obj3 = visible(8886);
            }
            const result = ICYMIActionCreatorsDefault.subscribeDiscoverRequests(requestWhenReady);
            let obj3 = { enabled: tmp, visible: tmp2, snapshot: ICYMIStore.getDiscoverSnapshot(), hasRequestInFlight: null, isPickerOpen: null };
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