// discord_app/modules/intelligence_layer/search/useSuggestedSearches.tsx
import SuggestedSearchStore from "SuggestedSearchStore.tsx";

const require = globalThis.__r;

const require = fn;
const EMPTY_SUGGESTED_SEARCHES = fn(13110).EMPTY_SUGGESTED_SEARCHES;
let closure_4 = fn(13111).SUGGESTED_SEARCHES_WINDOW_SIZE;
const size = fn(2);
let result = size.fileFinishedImporting("modules/intelligence_layer/search/useSuggestedSearches.tsx");

export function useSuggestedSearches(guildId, windowSize) {
  _require = guildId;
  windowSize = windowSize.windowSize;
  if (windowSize === undefined) {
    windowSize = closure_4;
  }
  let isNlpSearchEnabled;
  guildId = undefined;
  if (guildId != null) {
    guildId = guildId.guildId;
  }
  isNlpSearchEnabled = require("SmartSearchExperiments").useIsNlpSearchEnabled(guildId, windowSize.source);
  const obj2 = { suggestedSearches: null, isLoadingSuggestedSearches: null };
  const obj = require("SmartSearchExperiments");
  items = [isNlpSearchEnabled];
  const items1 = [guildId, isNlpSearchEnabled, windowSize];
  obj2.suggestedSearches = require("initialize").useStateFromStoresArray(
    items,
    () => {
      if (null != closure_0) {
        if (isNlpSearchEnabled) {
          let nextSuggestions = SuggestedSearchStore.getNextSuggestions(tmp, windowSize);
        }
        return nextSuggestions;
      }
      nextSuggestions = EMPTY_SUGGESTED_SEARCHES;
    },
    items1,
  );
  const tmpResult = require("initialize");
  const items2 = [isNlpSearchEnabled];
  const items3 = [guildId, isNlpSearchEnabled];
  obj2.isLoadingSuggestedSearches = require("initialize").useStateFromStores(
    items2,
    () => {
      let tmp2 = null == closure_0;
      if (!tmp2) {
        tmp2 = !isNlpSearchEnabled;
      }
      let result = !tmp2;
      if (!tmp2) {
        result = SuggestedSearchStore.isLoadingSuggestedSearches(closure_0);
      }
      return result;
    },
    items3,
  );
  return obj2;
}
