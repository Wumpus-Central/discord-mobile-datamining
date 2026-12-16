// discord_app/modules/waterwheels/discover/native/useWaterwheelsDiscoverAnalytics.tsx
import DispatcherDefault from "../../../../Dispatcher.tsx";
import WaterwheelsCardTypes from "../../cards/WaterwheelsCardTypes.tsx";
import WaterwheelsDiscoverJoinAttribution from "../WaterwheelsDiscoverJoinAttribution.tsx";
import WaterwheelsDiscoverFeedState from "../WaterwheelsDiscoverFeedState.tsx";
import WaterwheelsDiscoverAnalytics from "../WaterwheelsDiscoverAnalytics.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import AuthenticationStore from "../../../../stores/AuthenticationStore.tsx";
import SelectedGuildStore from "../../../../stores/SelectedGuildStore.tsx";

const require = globalThis.__r;

require = fn;
function toAnalyticsItems(viewableItems) {
  items = [];
  const iter = viewableItems[Symbol.iterator]();
  while (iter !== undefined) {
    let item = iter.next().item;
    if (null != item) {
      let obj = WaterwheelsDiscoverFeedState;
      let arr = items.push(obj.toDiscoverAnalyticsItem(tmp));
    }
    continue;
  }
  return items;
}
const AppState = fn(17).AppState;
const WATERWHEELS = fn(1071).WATERWHEELS;
const size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/useWaterwheelsDiscoverAnalytics.tsx");

export default function useWaterwheelsDiscoverAnalytics(arg0, arg1) {
  _require = arg0;
  closure_1 = arg1;
  const first = memo(
    noop.useState(() => {
      const waterwheelsDiscoverAnalyticsSession = new visible(first[8]).WaterwheelsDiscoverAnalyticsSession(
        visible(first[9]).discoverAnalyticsTracker,
      );
      return waterwheelsDiscoverAnalyticsSession;
    }),
    1,
  )[0];
  closure_129_0 = first;
  closure_129_2 = undefined;
  const navigation = require("Link").useNavigation();
  closure_129_1 = navigation;
  let obj = require("Link");
  [tmp4, closure_129_2] = memo(noop.useState({ visible: false, initialized: false }), 2);
  items = [navigation, first];
  const effect = noop.useEffect(() => {
    function update() {
      let tmp = c0;
      if (c0) {
        tmp = closure_1;
      }
      if (tmp) {
        tmp = SelectedGuildStore.getGuildId() === WATERWHEELS;
      }
      closure_0 = tmp;
      if (closure_0 != null) {
        obj.setVisible(tmp);
      }
      first((initialized) => {
        let tmp = initialized;
        if (!initialized.initialized) {
          const obj = { visible, initialized: true };
          tmp = obj;
        }
        return tmp;
      });
      obj = closure_0;
    }
    closure_1.isFocused();
    closure_1 = "active" === AppState.currentState;
    closure_3 = closure_1.addListener("focus", () => {
      c0 = true;
      closure_0 = undefined;
      let tmp = closure_1;
      if (closure_1) {
        tmp = SelectedGuildStore.getGuildId() === WATERWHEELS;
      }
      closure_0 = tmp;
      if (closure_0 != null) {
        obj.setVisible(tmp);
      }
      first((initialized) => {
        let tmp = initialized;
        if (!initialized.initialized) {
          const obj = { visible, initialized: true };
          tmp = obj;
        }
        return tmp;
      });
      obj = closure_0;
    });
    closure_4 = closure_1.addListener("blur", () => {
      c0 = false;
      if (closure_0 != null) {
        closure_0.setVisible(false);
      }
      first((initialized) => {
        let tmp = initialized;
        if (!initialized.initialized) {
          const obj = { visible, initialized: true };
          tmp = obj;
        }
        return tmp;
      });
    });
    closure_5 = AppState.addEventListener("change", (event) => {
      closure_1 = tmp;
      visible = undefined;
      let tmp2 = c0;
      if (c0) {
        tmp2 = tmp;
      }
      if (tmp2) {
        tmp2 = SelectedGuildStore.getGuildId() === WATERWHEELS;
      }
      visible = tmp2;
      if (visible != null) {
        obj.setVisible(tmp2);
      }
      first((initialized) => {
        let tmp = initialized;
        if (!initialized.initialized) {
          const obj = { visible, initialized: true };
          tmp = obj;
        }
        return tmp;
      });
      obj = visible;
    });
    SelectedGuildStore.addChangeListener(update);
    visible = undefined;
    let tmp2 = visible;
    if (visible) {
      tmp2 = closure_1;
    }
    if (tmp2) {
      tmp2 = SelectedGuildStore.getGuildId() === WATERWHEELS;
    }
    visible = tmp2;
    if (visible != null) {
      visible.setVisible(tmp2);
    }
    update((initialized) => {
      let tmp = initialized;
      if (!initialized.initialized) {
        const obj = { visible, initialized: true };
        tmp = obj;
      }
      return tmp;
    });
    return () => {
      closure_3();
      closure_4();
      closure_5.remove();
      SelectedGuildStore.removeChangeListener(update);
      if (closure_0 != null) {
        closure_0.dispose();
      }
    };
  }, items);
  const items1 = [arg1];
  ({ visible, initialized } = tmp4);
  memo = noop.useMemo(() => closure_1.map(WaterwheelsDiscoverFeedState.toDiscoverAnalyticsItem), items1);
  const items2 = [first, arg0, memo];
  const layoutEffect = noop.useLayoutEffect(() => {
    first.setFeed(closure_0, memo);
  }, items2);
  let obj2 = {
    visible,
    visibilityInitialized: initialized,
    viewabilityConfigCallbackPairs: null,
    trackAction: null,
    trackScroll: null,
  };
  const items3 = [first];
  obj2.viewabilityConfigCallbackPairs = noop.useMemo(() => {
    items = [
      {
        viewabilityConfig: { waitForInteraction: false, viewAreaCoveragePercentThreshold: 100, minimumViewTime: 50 },
        onViewableItemsChanged(viewableItems) {
          return first.trackSeenBatch(toAnalyticsItems(viewableItems.viewableItems));
        },
      },
      {
        viewabilityConfig: { waitForInteraction: false, itemVisiblePercentThreshold: 50, minimumViewTime: 50 },
        onViewableItemsChanged(viewableItems) {
          return first.updateDwellItems(toAnalyticsItems(viewableItems.viewableItems));
        },
      },
    ];
    return items;
  }, items3);
  const items4 = [first];
  obj2.trackAction = noop.useCallback((announcement, type, arg2) => {
    const result = WaterwheelsDiscoverFeedState.toDiscoverAnalyticsItem(announcement);
    const discoverActionParameters = WaterwheelsDiscoverAnalytics.getDiscoverActionParameters(type, arg2);
    const trackActionResult = first.trackAction(
      result,
      discoverActionParameters,
      type.type === WaterwheelsCardTypes.WaterwheelsActionType.JOIN_GUILD,
    );
    if (null != trackActionResult) {
      return WaterwheelsDiscoverJoinAttribution.captureDiscoverJoinAttribution(
        AuthenticationStore,
        trackActionResult,
        DispatcherDefault,
      );
    }
  }, items4);
  const items5 = [first];
  obj2.trackScroll = noop.useCallback(() => first.recordActivity(), items5);
  return obj2;
}
export function useWaterwheelsDiscoverVisibility(arg0) {
  _require = arg0;
  const navigation = require("Link").useNavigation();
  const tmp2 = _slicedToArray(noop.useState({ visible: false, initialized: false }), 2);
  dependencyMap = tmp2[1];
  items = [navigation, arg0];
  const effect = noop.useEffect(() => {
    function update() {
      let tmp = c0;
      if (c0) {
        tmp = closure_1;
      }
      if (tmp) {
        tmp = SelectedGuildStore.getGuildId() === WATERWHEELS;
      }
      closure_0 = tmp;
      if (closure_0 != null) {
        obj.setVisible(tmp);
      }
      first((initialized) => {
        let tmp = initialized;
        if (!initialized.initialized) {
          const obj = { visible, initialized: true };
          tmp = obj;
        }
        return tmp;
      });
      obj = closure_0;
    }
    closure_1.isFocused();
    closure_1 = "active" === AppState.currentState;
    closure_3 = closure_1.addListener("focus", () => {
      c0 = true;
      closure_0 = undefined;
      let tmp = closure_1;
      if (closure_1) {
        tmp = SelectedGuildStore.getGuildId() === WATERWHEELS;
      }
      closure_0 = tmp;
      if (closure_0 != null) {
        obj.setVisible(tmp);
      }
      first((initialized) => {
        let tmp = initialized;
        if (!initialized.initialized) {
          const obj = { visible, initialized: true };
          tmp = obj;
        }
        return tmp;
      });
      obj = closure_0;
    });
    closure_4 = closure_1.addListener("blur", () => {
      c0 = false;
      if (closure_0 != null) {
        closure_0.setVisible(false);
      }
      first((initialized) => {
        let tmp = initialized;
        if (!initialized.initialized) {
          const obj = { visible, initialized: true };
          tmp = obj;
        }
        return tmp;
      });
    });
    closure_5 = AppState.addEventListener("change", (event) => {
      closure_1 = tmp;
      visible = undefined;
      let tmp2 = c0;
      if (c0) {
        tmp2 = tmp;
      }
      if (tmp2) {
        tmp2 = SelectedGuildStore.getGuildId() === WATERWHEELS;
      }
      visible = tmp2;
      if (visible != null) {
        obj.setVisible(tmp2);
      }
      first((initialized) => {
        let tmp = initialized;
        if (!initialized.initialized) {
          const obj = { visible, initialized: true };
          tmp = obj;
        }
        return tmp;
      });
      obj = visible;
    });
    SelectedGuildStore.addChangeListener(update);
    visible = undefined;
    let tmp2 = visible;
    if (visible) {
      tmp2 = closure_1;
    }
    if (tmp2) {
      tmp2 = SelectedGuildStore.getGuildId() === WATERWHEELS;
    }
    visible = tmp2;
    if (visible != null) {
      visible.setVisible(tmp2);
    }
    update((initialized) => {
      let tmp = initialized;
      if (!initialized.initialized) {
        const obj = { visible, initialized: true };
        tmp = obj;
      }
      return tmp;
    });
    return () => {
      closure_3();
      closure_4();
      closure_5.remove();
      SelectedGuildStore.removeChangeListener(update);
      if (closure_0 != null) {
        closure_0.dispose();
      }
    };
  }, items);
  return tmp2[0];
}
