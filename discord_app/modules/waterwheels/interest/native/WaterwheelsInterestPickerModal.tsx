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
    closure_11 = undefined;
    completePicker = function completePicker(arg0, arg1) {
      if (!ref.current) {
        const interestPickerCompletion = InterestPickerCompletion.getInterestPickerCompletion(arg0, arg1);
        ({ pick_count, pick_ids } = interestPickerCompletion);
        if (flag) {
          callback(tmp6);
        } else {
          let trackResult = constants;
          const obj3 = {};
          const merged = Object.assign(obj4);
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
    navigation = obj.useNavigation();
    closure_1 = navigation;
    obj2 = c0(closure_2[12]);
    interestPickerGameList = obj2.useInterestPickerGameList(WaterwheelsInterestPickerModal);
    closure_2 = interestPickerGameList;
    num = 1;
    first = closure_3(
      closure_4.useState(() => ref2.getPicks()),
      1,
    )[0];
    closure_3 = first;
    first1 = closure_3(
      closure_4.useState(() => (flag ? first : [])),
      1,
    )[0];
    closure_4 = first1;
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
    closure_5 = memo;
    obj3 = c0(closure_2[14]);
    waterwheelsDiscoverEnabled = obj3.useWaterwheelsDiscoverEnabled(WaterwheelsInterestPickerModal);
    closure_6 = waterwheelsDiscoverEnabled;
    closure_7 = closure_4.useRef(false);
    closure_8 = closure_4.useRef(0);
    closure_9 = closure_4.useRef(0);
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
        const result1 = InterestPickerActionCreators.markInterestPickerSeen();
        const discoverSnapshot = ICYMIStore.getDiscoverSnapshot();
        if (someResult) {
          const dehydrated = ICYMIActionCreatorsDefault.fetchDehydrated({
            isDiscoverPickerCommit: true,
            clearDiscoverSnapshot: true,
          });
        } else {
          let tmp24 = "idle" === discoverSnapshot.status;
          if (!tmp24) {
            let tmp25 = "success" === discoverSnapshot.status;
            if (tmp25) {
              let tmp27 = null == discoverSnapshot.loadedAt;
              if (!tmp27) {
                const _Date = Date;
                const diff = Date.now() - discoverSnapshot.loadedAt;
                tmp27 = diff >= DiscoverRequestState.DISCOVER_SNAPSHOT_MAX_AGE_MS;
              }
              tmp25 = tmp27;
            }
            tmp24 = tmp25;
          }
          if (tmp24) {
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
    closure_10 = callback;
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
        closure_8.current = Date.now();
        const obj2 = {
          arm: InterestPickerPerformance.DISCOVER_PICKER_ARM,
          catalog_version: InterestPickerCatalogs.INTEREST_PICKER_CATALOG_VERSION,
        };
        AnalyticsUtilsDefault.track(constants.WATERWHEELS_INTEREST_PICKER_EXPOSURE, obj2);
      }
    }, items2);
    effect1 = closure_4.useEffect(() => {
      const result = flag(interestPickerGameList[15]).setInterestPickerOpen(true);
      return () => flag(interestPickerGameList[15]).setInterestPickerOpen(false);
    }, []);
    items3 = [,];
    items3[0] = flag;
    items3[1] = navigation;
    effect2 = closure_4.useEffect(
      () =>
        navigation.addListener("beforeRemove", () => {
          let current = closure_1_0;
          if (!closure_1_0) {
            current = ref.current;
          }
          if (!current) {
            current = !flag(interestPickerGameList[14]).getWaterwheelsDiscoverEnabled(
              WaterwheelsInterestPickerModal,
              false,
            );
            const obj = flag(interestPickerGameList[14]);
          }
          if (!current) {
            const result = flag(interestPickerGameList[15]).markInterestPickerSeen();
            const obj2 = flag(interestPickerGameList[15]);
          }
        }),
      items3,
    );
    items4 = [];
    items4[0] = waterwheelsDiscoverEnabled;
    effect3 = closure_4.useEffect(() => {
      let current = waterwheelsDiscoverEnabled;
      if (!waterwheelsDiscoverEnabled) {
        current = ref.current;
      }
      if (!current) {
        ModalActionCreatorsDefault.popWithKey(closure_10);
      }
    }, items4);
    items5 = [, , ,];
    items5[0] = memo;
    items5[1] = callback;
    items5[2] = waterwheelsDiscoverEnabled;
    items5[3] = flag;
    effect4 = closure_4.useEffect(() => {
      if (tmp) {
        if (flag) {
          ModalActionCreatorsDefault.popWithKey(closure_10);
        } else {
          callback([]);
        }
      }
      tmp = null == memo && waterwheelsDiscoverEnabled;
    }, items5);
    if (null != memo) {
      if (null != interestPickerGameList) {
        if (waterwheelsDiscoverEnabled) {
          obj1 = { arm: null, catalog_version: null };
          obj1.arm = tmp2(tmp3[21]).DISCOVER_PICKER_ARM;
          obj1.catalog_version = tmp2(tmp3[13]).INTEREST_PICKER_CATALOG_VERSION;
          closure_11 = obj1;
          tmp16 = jsx;
          obj8 = { style: null, children: null };
          obj8.style = tmp.screen;
          tmp18 = closure_1;
          tmp17 = closure_5;
          obj9 = {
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
          obj9.catalog = memo;
          obj10 = {};
          tmp20 = obj10;
          tmp21 = obj1;
          tmp19 = closure_1(tmp3[23]);
          merged = Object.assign(obj1);
          str = "modal";
          obj10.surface = "modal";
          obj9.performanceContext = obj10;
          intl = tmp2(tmp3[24]).intl;
          obj9.title = intl.string(closure_1(tmp3[25])["5MUKTF"]);
          intl2 = tmp2(tmp3[24]).intl;
          obj9.subtitle = intl2.string(closure_1(tmp3[25]).JHGKEA);
          if (flag) {
            num = 0;
          }
          obj9.minSelection = num;
          obj9.initialSelection = first1;
          obj9.allowEmptySelection = flag;
          obj9.onRowSeen = function onRowSeen(arg0) {
            ref3.current = Math.max(ref3.current, arg0);
          };
          obj9.onGameToggle = function onGameToggle(game_id, grid_position, selected) {
            if (!flag) {
              const obj2 = {};
              const merged = Object.assign(obj4);
              obj2.game_id = game_id;
              obj2.grid_position = grid_position;
              obj2.selected = selected;
              AnalyticsUtilsDefault.track(constants.WATERWHEELS_INTEREST_PICKER_TILE_TOGGLE, obj2);
            }
          };
          obj9.onSearch = function onSearch(query_length, result_count) {
            if (!flag) {
              const obj2 = {};
              const merged = Object.assign(obj4);
              obj2.query_length = query_length;
              obj2.result_count = result_count;
              obj2.no_results = 0 === result_count;
              AnalyticsUtilsDefault.track(constants.WATERWHEELS_INTEREST_PICKER_SEARCH, obj2);
            }
          };
          obj9.onContinue = function onContinue(arg0) {
            completePicker(arg0, false);
          };
          obj9.onSkip = function onSkip(arg0) {
            if (flag) {
              ModalActionCreatorsDefault.popWithKey(closure_10);
            } else {
              completePicker(arg0, true);
            }
          };
          obj8.children = tmp16(tmp19, obj9);
          return tmp16(tmp17, obj8);
        }
      }
    }
    return null;
  }
}
const View = fn(17).View;
const GRID_COLUMNS = fn(18419).GRID_COLUMNS;
let closure_10 = fn(18427).WATERWHEELS_INTEREST_PICKER_MODAL_KEY;
const Constants = fn(1071);
({ AnalyticEvents: closure_11, WATERWHEELS: closure_12, ModalAnimation } = Constants);
const jsx = fn(21).jsx;
const WaterwheelsInterestPickerModal = "WaterwheelsInterestPickerModal";
const createStyles = fn(5186);
const colors = createStyles.createStyles({ screen: { flex: 1 } });
WaterwheelsInterestPickerModal.modalConfig = { animation: ModalAnimation.SLIDE_IN_OUT };
const size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/WaterwheelsInterestPickerModal.tsx");

export default WaterwheelsInterestPickerModal;
