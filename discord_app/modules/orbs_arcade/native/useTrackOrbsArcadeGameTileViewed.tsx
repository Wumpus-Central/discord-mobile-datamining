// === Module 17162: useTrackOrbsArcadeGameTileViewed ===

// Module 17162 (useTrackOrbsArcadeGameTileViewed)
import useTimeoutDefault from "useTimeout" /* 14049 */;
import OrbsArcadeAnalytics from "OrbsArcadeAnalytics" /* 17163 */;
import AppStateStore from "AppStateStore" /* 2124 */;

const require = globalThis.__r;

require = fn;
const AppStates = fn(1071).AppStates;
let closure_5 = fn(14593).MIN_QUEST_VIEW_TIME_SECONDS;
const size = fn(2);
let result = size.fileFinishedImporting("modules/orbs_arcade/native/useTrackOrbsArcadeGameTileViewed.tsx");

export default function useTrackOrbsArcadeGameTileViewed(arg0, arg1, arg2) {
  _require = arg0;
  importDefault = arg1;
  items = [AppStateStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => state.getState() === constants.ACTIVE);
  let result = null;
  const obj = require("initialize");
  if (arg2) {
    result = null;
    if (stateFromStores) {
      result = 1000 * closure_5;
    }
  }
  useTimeoutDefault(() => OrbsArcadeAnalytics.trackOrbsArcadeGameTileViewed(closure_0, closure_1), result);
};