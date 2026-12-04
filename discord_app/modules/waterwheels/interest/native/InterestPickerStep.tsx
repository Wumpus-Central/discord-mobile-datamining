// discord_app/modules/waterwheels/interest/native/InterestPickerStep.tsx
import SentryUtilsDefault from "../../../../utils/SentryUtils.native.tsx";
import InterestPickerActionCreators from "../InterestPickerActionCreators.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
let jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestPickerStep.tsx");

export default function InterestPickerStep(navigation) {
  navigation = navigation.navigation;
  _slicedToArray = undefined;
  let setPicks;
  let onComplete = navigation.route.params.onComplete;
  const discoverEnabled = _slicedToArray(
    setPicks.useState(() => navigation(first[3]).getWaterwheelsDiscoverEnabled("nuf_interest_picker_step", false)),
    1,
  )[0];
  const interestPickerGameList = navigation(discoverEnabled[4]).useInterestPickerGameList("InterestPickerStep");
  const tmp5 = onComplete(discoverEnabled[5])("InterestPickerStep");
  _slicedToArray = tmp5;
  let obj = navigation(discoverEnabled[4]);
  const tmp2 = discoverEnabled;
  const tmp4 = onComplete;
  setPicks = navigation(discoverEnabled[6]).useInterestPickerPicks().setPicks;
  jsx = setPicks.useRef(false);
  items = [navigation, onComplete, setPicks];
  onComplete = setPicks.useCallback((arg0, arg1) => {
    if (!ref.current) {
      tmp.current = true;
      setPicks(arg0);
      const result = InterestPickerActionCreators.markInterestPickerSeen();
      if (null == onComplete) {
        const obj3 = { tags: { reason: "missing_on_complete" } };
        SentryUtilsDefault.captureMessage("waterwheels picker step missing completion callback", obj3);
        navigation.goBack();
      } else {
        tmp8(arg1);
      }
    }
  }, items);
  const items1 = [discoverEnabled, navigation];
  const effect = setPicks.useEffect(
    () =>
      navigation.addListener("beforeRemove", () => {
        let waterwheelsDiscoverEnabled = discoverEnabled;
        if (discoverEnabled) {
          waterwheelsDiscoverEnabled = !ref.current;
        }
        if (waterwheelsDiscoverEnabled) {
          waterwheelsDiscoverEnabled = navigation(first[3]).getWaterwheelsDiscoverEnabled(
            "nuf_interest_picker_step",
            false,
          );
          const obj = navigation(first[3]);
        }
        if (waterwheelsDiscoverEnabled) {
          const result = navigation(first[7]).markInterestPickerSeen();
          const obj2 = navigation(first[7]);
        }
      }),
    items1,
  );
  const items2 = [tmp5, onComplete];
  const effect1 = setPicks.useEffect(() => {
    if (null == closure_3) {
      callback([], true);
    }
  }, items2);
  let tmp9 = null;
  if (null != tmp5) {
    tmp9 = null;
    if (null != interestPickerGameList) {
      let obj3 = { arm: interestPickerGameList, catalog: tmp5, discoverEnabled, onComplete };
      tmp9 = jsx(tmp4(tmp2[9]), { arm: interestPickerGameList, catalog: tmp5, discoverEnabled, onComplete });
    }
  }
  return tmp9;
}
