// discord_app/modules/waterwheels/discover/WaterwheelsDiscoverFeedState.tsx
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/waterwheels/discover/WaterwheelsDiscoverFeedState.tsx");

export function toDiscoverAnalyticsItem(itemId) {
  return {
    itemId: itemId.itemId,
    index: itemId.displayIndex,
    brokerPosition: itemId.brokerPosition,
    loadId: itemId.loadId,
    score: itemId.score,
    cardType: itemId.card.type,
  };
}
export function selectWaterwheelsDiscoverEntries(EMPTY_DISCOVER_SNAPSHOT, fn) {
  const loadId = EMPTY_DISCOVER_SNAPSHOT.loadId;
  if (EMPTY_DISCOVER_SNAPSHOT.hasSnapshot) {
    if (null != loadId) {
      const items1 = [];
      const _Set = Set;
      set = new Set();
      const _Set2 = Set;
      const set1 = new Set();
      let flag = false;
      items = EMPTY_DISCOVER_SNAPSHOT.items;
      const iter = items[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp5 = nextResult;
        if (!set.has(nextResult.id)) {
          if (!set1.has(tmp5.card.id)) {
            if (fn(tmp5.card)) {
              if ("connection" !== tmp5.card.type) {
                let addResult = set.add(tmp5.id);
                let addResult1 = set1.add(tmp5.card.id);
                let obj = {
                  key: null,
                  itemId: null,
                  displayIndex: null,
                  brokerPosition: null,
                  loadId: null,
                  score: null,
                  card: null,
                };
                let _HermesInternal = HermesInternal;
                obj.key = "" + loadId + ":" + tmp5.id;
                obj.itemId = tmp5.card.id;
                obj.displayIndex = items1.length;
                obj.brokerPosition = tmp5.brokerPosition;
                obj.loadId = loadId;
                let score = tmp5.score;
                if (score == null) {
                  score = null;
                }
                obj.score = score;
                obj.card = tmp5.card;
                let arr = items1.push(obj);
              } else {
                if (!flag) {
                  if (items1.length >= 4) {
                    flag = true;
                  }
                }
                continue;
              }
              continue;
            }
          }
        }
        continue;
      }
      return items1;
    }
  }
  return [];
}
export function getWaterwheelsDiscoverFeedStatus(snapshot, length) {
  if (length > 0) {
    return "cards";
  } else {
    const status = snapshot.status;
    if ("success" === status) {
      return "empty";
    } else if ("error" === status) {
      return "error";
    } else {
      return "loading";
    }
  }
}
export function shouldRequestWaterwheelsDiscover(visible) {
  ({ enabled, snapshot, hasRequestInFlight, isPickerOpen } = visible);
  if (enabled) {
    enabled = visible.visible;
  }
  if (enabled) {
    enabled = "idle" === snapshot.status;
  }
  if (enabled) {
    enabled = !hasRequestInFlight;
  }
  if (enabled) {
    enabled = !isPickerOpen;
  }
  return enabled;
}
