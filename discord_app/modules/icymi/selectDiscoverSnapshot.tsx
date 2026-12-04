// === Module 8958: selectDiscoverSnapshot ===

// Module 8958 (selectDiscoverSnapshot)
import ICYMITypes from "ICYMITypes" /* 8942 */;
import parseWaterwheelsCard from "parseWaterwheelsCard" /* 8951 */;
import _slicedToArray from "module_32" /* 32 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/icymi/selectDiscoverSnapshot.tsx");

export function selectDiscoverSnapshot(items, fn) {
  items = [];
  set = new Set();
  const entries = items.entries();
  while (tmp2 !== undefined) {
    let tmp5 = _slicedToArray(tmp3, 2);
    [tmp6, tmp7] = tmp5;
    if (tmp7.type === ICYMITypes.ICYMIItemTypes.DISCOVER_ITEM) {
      let tmp9Result = parseWaterwheelsCard;
      let data = tmp7.data;
      let item;
      if (data != null) {
        item = data.item;
      }
      let parseWaterwheelsCardResult = tmp9Result.parseWaterwheelsCard(item);
      let tmp13 = parseWaterwheelsCardResult;
      if (parseWaterwheelsCardResult.ok) {
        let tmp9Result2 = parseWaterwheelsCard;
        if (tmp9Result2.isSupportedDiscoverCard(tmp13.card)) {
          if (!set.has(tmp13.card.id)) {
            let addResult = set.add(tmp13.card.id);
            let obj = {};
            let merged = Object.assign(tmp7);
            obj.brokerPosition = tmp6;
            obj.card = tmp13.card;
            let tmp22 = obj;
            let arr = items.push(obj);
            if (fn != null) {
              let tmp26 = fn(tmp7, tmp22);
            }
          }
        }
      }
    }
    continue;
  }
  return items;
}