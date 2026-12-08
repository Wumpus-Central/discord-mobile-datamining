// discord_app/modules/waterwheels/interest/native/InterestPickerFlow.tsx
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import InterestPickerCatalogs from "InterestPickerCatalogs.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const AnalyticEvents = fn(1071).AnalyticEvents;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestPickerFlow.tsx");

export default function InterestPickerFlow(onComplete) {
  ({ arm, discoverEnabled } = onComplete);
  onComplete = onComplete.onComplete;
  let getPicks;
  let first;
  arm = undefined;
  let memo;
  const interestPickerPicks = discoverEnabled(getPicks[4]).useInterestPickerPicks();
  getPicks = interestPickerPicks.getPicks;
  const setPicks = interestPickerPicks.setPicks;
  let tmp4 = setPicks(first.useState("picker"), 2);
  first = tmp4[0];
  closure_5 = tmp4[1];
  const first1 = setPicks(first.useState(discoverEnabled(getPicks[5]).createInterestGuildsResource), 1)[0];
  first.useRef(false);
  first.useRef(0);
  first.useRef(0);
  const callback = first.useCallback((arg0) => {
    ref2.current = Math.max(ref2.current, arg0);
  }, []);
  const callback1 = first.useCallback((arg0) => {
    ref3.current = Math.max(ref3.current, arg0);
  }, []);
  const callback2 = first.useCallback(() => ref3.current, []);
  first.useRef(0);
  if (discoverEnabled) {
    arm = tmp(tmp2[6]).DISCOVER_PICKER_ARM;
  }
  items = [arm];
  memo = obj2.useMemo(() => ({ arm, catalog_version: InterestPickerCatalogs.INTEREST_PICKER_CATALOG_VERSION }), items);
  let items1 = [first, memo];
  const effect = obj2.useEffect(() => {
    if ("picker" === first) {
      const _Date = Date;
      closure_10.current = Date.now();
      AnalyticsUtilsDefault.track(AnalyticEvents.WATERWHEELS_INTEREST_PICKER_EXPOSURE, memo);
    }
  }, items1);
  const items2 = [first1];
  const effect1 = obj2.useEffect(() => () => first1.dispose(), items2);
  if ("guilds" === first) {
    const obj3 = {
      analyticsContext: memo,
      onRowSeen: callback1,
      getMaxRowSeen: callback2,
      gameIds: getPicks(),
      resource: first1,
      onBack() {
        return closure_5("picker");
      },
      onComplete() {
        const tmp = getPicks();
        if (!ref.current) {
          tmp3.current = true;
          setPicks(tmp);
          first1.dispose();
          onComplete(tmp, 0 === tmp2);
          const tmp4 = 0 === tmp2;
        }
      },
    };
    let tmp17Result = first1(onComplete(tmp2[9]), obj3);
    const tmp16 = onComplete(tmp2[9]);
  } else {
    const obj4 = {
      catalog: onComplete.catalog,
      performanceContext: null,
      onRowSeen: null,
      title: null,
      subtitle: null,
      minSelection: 1,
      initialSelection: null,
      onGameToggle: null,
      onSearch: null,
      onContinue: null,
      onSkip: null,
    };
    const obj5 = {};
    let merged = Object.assign(memo);
    obj5.surface = "onboarding";
    obj4.performanceContext = obj5;
    obj4.onRowSeen = callback;
    const intl = tmp(tmp2[11]).intl;
    obj4.title = intl.string(onComplete(tmp2[12])["5MUKTF"]);
    const intl2 = tmp(tmp2[11]).intl;
    const tmp23 = onComplete(tmp2[12]);
    obj4.subtitle = intl2.string(discoverEnabled ? tmp23.JHGKEA : tmp23.g99NWl);
    obj4.initialSelection = getPicks();
    obj4.onGameToggle = function onGameToggle(game_id, grid_position, selected) {
      const obj2 = {};
      const merged = Object.assign(memo);
      obj2.game_id = game_id;
      obj2.grid_position = grid_position;
      obj2.selected = selected;
      return AnalyticsUtilsDefault.track(AnalyticEvents.WATERWHEELS_INTEREST_PICKER_TILE_TOGGLE, obj2);
    };
    obj4.onSearch = function onSearch(arg0) {
      ({ query, resultCount } = arg0);
      const obj2 = {};
      const merged = Object.assign(memo);
      obj2.query = query;
      obj2.query_length = query.length;
      obj2.result_count = resultCount;
      obj2.no_results = 0 === resultCount;
      return AnalyticsUtilsDefault.track(AnalyticEvents.WATERWHEELS_INTEREST_PICKER_SEARCH, obj2);
    };
    obj4.onContinue = function onContinue(pick_ids) {
      const obj2 = {};
      const merged = Object.assign(memo);
      obj2.max_row_seen = ref2.current;
      obj2.pick_count = pick_ids.length;
      obj2.pick_ids = pick_ids;
      obj2.duration_ms = Math.max(0, Date.now() - ref4.current);
      AnalyticsUtilsDefault.track(AnalyticEvents.WATERWHEELS_INTEREST_PICKER_CONTINUE, obj2);
      if (discoverEnabled) {
        if (!ref.current) {
          tmp9.current = true;
          setPicks(pick_ids);
          first1.dispose();
          onComplete(pick_ids, false);
        }
      } else {
        setPicks(pick_ids);
        first1.setPicks(pick_ids);
        closure_5("guilds");
      }
    };
    obj4.onSkip = function onSkip() {
      items = [];
      const obj2 = {};
      const merged = Object.assign(memo);
      obj2.max_row_seen = ref2.current;
      obj2.pick_count = items.length;
      obj2.pick_ids = items;
      obj2.duration_ms = Math.max(0, Date.now() - ref4.current);
      AnalyticsUtilsDefault.track(AnalyticEvents.WATERWHEELS_INTEREST_PICKER_SKIP, obj2);
      const items1 = [];
      if (discoverEnabled) {
        if (!ref.current) {
          tmp9.current = true;
          setPicks(items1);
          first1.dispose();
          onComplete(items1, true);
        }
      } else {
        setPicks(items1);
        const popular = first1.loadPopular();
        closure_5("guilds");
      }
    };
    tmp17Result = first1(onComplete(tmp2[10]), obj4);
    const tmp19 = onComplete(tmp2[10]);
  }
  return tmp17Result;
}
