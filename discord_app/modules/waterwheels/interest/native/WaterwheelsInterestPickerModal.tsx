// discord_app/modules/waterwheels/interest/native/WaterwheelsInterestPickerModal.tsx
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import ModalActionCreatorsDefault from "../../../../actions/ModalActionCreators.tsx";
import DiscoverRequestState from "../../../icymi/DiscoverRequestState.tsx";
import ICYMIActionCreatorsDefault from "../../../icymi/ICYMIActionCreators.tsx";
import InterestPickerActionCreators from "../InterestPickerActionCreators.tsx";
import InterestPickerCatalogs from "InterestPickerCatalogs.tsx";
import WaterwheelsDiscoverNavigation from "../../discover/native/WaterwheelsDiscoverNavigation.tsx";
import InterestPickerPerformance from "InterestPickerPerformance.tsx";
import InterestPickerCompletion from "../InterestPickerCompletion.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ICYMIStore from "../../../icymi/ICYMIStore.tsx";
import SelectedGuildStore from "../../../../stores/SelectedGuildStore.tsx";
import InterestPickerSessionStore from "../InterestPickerSessionStore.tsx";

require = fn;
class WaterwheelsInterestPickerModal {
  constructor(arg0) {
    flag = global.edit;
    if (flag === undefined) {
      flag = false;
    }
    c0 = flag;
    closure_1 = undefined;
    closure_2 = undefined;
    closure_3 = undefined;
    closure_4 = undefined;
    closure_5 = undefined;
    closure_6 = undefined;
    closure_7 = undefined;
    closure_8 = undefined;
    closure_9 = undefined;
    closure_10 = undefined;
    completePicker = function completePicker(arg0, arg1) {
      if (!ref.current) {
        const interestPickerCompletion = InterestPickerCompletion.getInterestPickerCompletion(arg0, arg1);
        ({ pick_count, pick_ids } = interestPickerCompletion);
        if (flag) {
          callback(tmp6);
        } else {
          let trackResult = constants;
          obj3 = {};
          const merged = Object.assign(obj3);
          obj3.max_row_seen = ref3.current;
          obj3.pick_count = pick_count;
          obj3.pick_ids = pick_ids;
          const _Math = Math;
          pick_count = Math.max;
          const _Date = Date;
          pick_ids = pick_count(0, Date.now() - ref2.current);
          obj3.duration_ms = pick_ids;
          trackResult = AnalyticsUtilsDefault.track(
            arg1 ? trackResult.WATERWHEELS_INTEREST_PICKER_SKIP : trackResult.WATERWHEELS_INTEREST_PICKER_CONTINUE,
            obj3,
          );
          const tmp10 = arg1
            ? trackResult.WATERWHEELS_INTEREST_PICKER_SKIP
            : trackResult.WATERWHEELS_INTEREST_PICKER_CONTINUE;
        }
      }
    };
    tmp2 = c0;
    tmp3 = closure_2;
    tmp = closure_15();
    obj = c0(closure_2[11]);
    interestPickerGameList = obj.useInterestPickerGameList(WaterwheelsInterestPickerModal);
    closure_1 = interestPickerGameList;
    num = 1;
    first = closure_3(
      closure_4.useState(() => ref3.getPicks()),
      1,
    )[0];
    closure_2 = first;
    first1 = closure_3(
      closure_4.useState(() => (flag ? first : [])),
      1,
    )[0];
    closure_3 = first1;
    items = [, ,];
    items[0] = interestPickerGameList;
    items[1] = flag;
    items[2] = first1;
    memo = closure_4.useMemo(() => {
      if (null == interestPickerGameList) {
        return null;
      } else {
        const interestPickerCatalog = InterestPickerCatalogs.getInterestPickerCatalog(tmp);
        if (null == interestPickerCatalog) {
          return null;
        } else if (flag) {
          const _Array = Array;
          const _Set = Set;
          set = new Set(first1);
          const arr = Array.from(set);
          const _Set2 = Set;
          items = [];
          const set1 = new Set(arr);
          HermesBuiltin.arraySpread(
            interestPickerCatalog.filter((item) => !set1.has(item)),
            HermesBuiltin.arraySpread(arr, 0),
          );
          const _Math = Math;
          return items.slice(0, Math.max(arr.length, items.length - (items.length % GRID_COLUMNS)));
        } else {
          return interestPickerCatalog;
        }
      }
    }, items);
    closure_4 = memo;
    obj2 = c0(closure_2[13]);
    waterwheelsDiscoverEnabled = obj2.useWaterwheelsDiscoverEnabled(WaterwheelsInterestPickerModal);
    closure_5 = waterwheelsDiscoverEnabled;
    closure_6 = closure_4.useRef(false);
    closure_7 = closure_4.useRef(0);
    closure_8 = closure_4.useRef(0);
    items1 = [];
    items1[0] = first;
    callback = closure_4.useCallback((items) => {
      if (!ref.current) {
        tmp.current = true;
        const _Set = Set;
        set = new Set(first);
        const _Set2 = Set;
        const set1 = new Set(items);
        let someResult = set.size !== set1.size;
        if (!someResult) {
          items = [];
          HermesBuiltin.arraySpread(tmp13, 0);
          someResult = items.some((item) => !set.has(item));
        }
        const result = InterestPickerActionCreators.setInterestPickerPicks(items);
        const discoverSnapshot = ICYMIStore.getDiscoverSnapshot();
        if (someResult) {
          const dehydrated = ICYMIActionCreatorsDefault.fetchDehydrated({
            isDiscoverPickerCommit: true,
            clearDiscoverSnapshot: true,
          });
        } else {
          let tmp23 = "idle" === discoverSnapshot.status;
          if (!tmp23) {
            let tmp24 = "success" === discoverSnapshot.status;
            if (tmp24) {
              let tmp26 = null == discoverSnapshot.loadedAt;
              if (!tmp26) {
                const _Date = Date;
                const diff = Date.now() - discoverSnapshot.loadedAt;
                tmp26 = diff >= DiscoverRequestState.DISCOVER_SNAPSHOT_MAX_AGE_MS;
              }
              tmp24 = tmp26;
            }
            tmp23 = tmp24;
          }
          if (tmp23) {
            const dehydrated1 = ICYMIActionCreatorsDefault.fetchDehydrated();
          }
        }
        ModalActionCreatorsDefault.popWithKey(closure_10);
        if (SelectedGuildStore.getGuildId() !== application_id) {
          const waterwheelsDiscover = WaterwheelsDiscoverNavigation.selectWaterwheelsDiscover();
          const tmp18Result = WaterwheelsDiscoverNavigation;
        }
      }
    }, items1);
    closure_9 = callback;
    items2 = [, ,];
    items2[0] = interestPickerGameList;
    items2[1] = waterwheelsDiscoverEnabled;
    items2[2] = flag;
    effect = closure_4.useEffect(() => {
      let tmp = !flag;
      if (!flag) {
        tmp = null != interestPickerGameList;
      }
      if (tmp) {
        tmp = waterwheelsDiscoverEnabled;
      }
      if (tmp) {
        const _Date = Date;
        closure_7.current = Date.now();
        const obj2 = {
          arm: InterestPickerPerformance.DISCOVER_PICKER_ARM,
          catalog_version: InterestPickerCatalogs.INTEREST_PICKER_CATALOG_VERSION,
        };
        AnalyticsUtilsDefault.track(constants.WATERWHEELS_INTEREST_PICKER_EXPOSURE, obj2);
      }
    }, items2);
    effect1 = closure_4.useEffect(() => {
      const result = flag(first[14]).setInterestPickerOpen(true);
      return () => flag(first[14]).setInterestPickerOpen(false);
    }, []);
    items3 = [];
    items3[0] = waterwheelsDiscoverEnabled;
    effect2 = closure_4.useEffect(() => {
      let current = waterwheelsDiscoverEnabled;
      if (!waterwheelsDiscoverEnabled) {
        current = ref.current;
      }
      if (!current) {
        ModalActionCreatorsDefault.popWithKey(closure_10);
      }
    }, items3);
    items4 = [, , ,];
    items4[0] = memo;
    items4[1] = callback;
    items4[2] = waterwheelsDiscoverEnabled;
    items4[3] = flag;
    effect3 = closure_4.useEffect(() => {
      if (tmp) {
        if (flag) {
          ModalActionCreatorsDefault.popWithKey(closure_10);
        } else {
          callback([]);
        }
      }
      tmp = null == memo && waterwheelsDiscoverEnabled;
    }, items4);
    if (null != memo) {
      if (null != interestPickerGameList) {
        if (waterwheelsDiscoverEnabled) {
          obj1 = { arm: null, catalog_version: null };
          obj1.arm = tmp2(tmp3[20]).DISCOVER_PICKER_ARM;
          obj1.catalog_version = tmp2(tmp3[12]).INTEREST_PICKER_CATALOG_VERSION;
          closure_10 = obj1;
          tmp14 = jsx;
          obj7 = { style: null, children: null };
          obj7.style = tmp.screen;
          tmp16 = closure_1;
          tmp15 = closure_5;
          obj8 = {
            catalog: null,
            performanceContext: null,
            title: null,
            subtitle: null,
            minSelection: null,
            initialSelection: null,
            allowEmptySelection: null,
            onRowSeen: null,
            onGameToggle: null,
            onSearch: null,
            onContinue: null,
            onSkip: null,
          };
          obj8.catalog = memo;
          obj9 = {};
          tmp18 = obj9;
          tmp19 = obj1;
          tmp17 = closure_1(tmp3[22]);
          merged = Object.assign(obj1);
          str = "modal";
          obj9.surface = "modal";
          obj8.performanceContext = obj9;
          intl = tmp2(tmp3[23]).intl;
          obj8.title = intl.string(closure_1(tmp3[24])["5MUKTF"]);
          intl2 = tmp2(tmp3[23]).intl;
          obj8.subtitle = intl2.string(closure_1(tmp3[24]).JHGKEA);
          if (flag) {
            num = 0;
          }
          obj8.minSelection = num;
          obj8.initialSelection = first1;
          obj8.allowEmptySelection = flag;
          obj8.onRowSeen = function onRowSeen(arg0) {
            ref3.current = Math.max(ref3.current, arg0);
          };
          obj8.onGameToggle = function onGameToggle(game_id, grid_position, selected) {
            if (!flag) {
              const obj2 = {};
              const merged = Object.assign(obj3);
              obj2.game_id = game_id;
              obj2.grid_position = grid_position;
              obj2.selected = selected;
              AnalyticsUtilsDefault.track(constants.WATERWHEELS_INTEREST_PICKER_TILE_TOGGLE, obj2);
            }
          };
          obj8.onSearch = function onSearch(arg0) {
            ({ query, resultCount } = arg0);
            if (!flag) {
              const obj2 = {};
              const merged = Object.assign(obj3);
              obj2.query = query;
              obj2.query_length = query.length;
              obj2.result_count = resultCount;
              obj2.no_results = 0 === resultCount;
              AnalyticsUtilsDefault.track(constants.WATERWHEELS_INTEREST_PICKER_SEARCH, obj2);
            }
          };
          obj8.onContinue = function onContinue(arg0) {
            completePicker(arg0, false);
          };
          obj8.onSkip = function onSkip(arg0) {
            if (flag) {
              ModalActionCreatorsDefault.popWithKey(closure_10);
            } else {
              completePicker(arg0, true);
            }
          };
          obj7.children = tmp14(tmp17, obj8);
          return tmp14(tmp15, obj7);
        }
      }
    }
    return null;
  }
}
const View = fn(17).View;
const GRID_COLUMNS = fn(18608).GRID_COLUMNS;
let closure_10 = fn(18615).WATERWHEELS_INTEREST_PICKER_MODAL_KEY;
const Constants = fn(1071);
({ AnalyticEvents: closure_11, WATERWHEELS: closure_12, ModalAnimation } = Constants);
const jsx = fn(21).jsx;
const WaterwheelsInterestPickerModal = "WaterwheelsInterestPickerModal";
const createStyles = fn(5244);
const colors = createStyles.createStyles({ screen: { flex: 1 } });
WaterwheelsInterestPickerModal.modalConfig = { animation: ModalAnimation.SLIDE_IN_OUT };
const size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/WaterwheelsInterestPickerModal.tsx");

export default WaterwheelsInterestPickerModal;
