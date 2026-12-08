// discord_app/modules/waterwheels/interest/native/InterestPickerStep.tsx
import SentryUtilsDefault from "../../../../utils/SentryUtils.native.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestPickerStep.tsx");

export default function InterestPickerStep(navigation) {
  navigation = navigation.navigation;
  noop = undefined;
  let onComplete = navigation.route.params.onComplete;
  const interestPickerGameList = navigation(18485).useInterestPickerGameList("InterestPickerStep");
  const tmp4 = onComplete(20290)("InterestPickerStep");
  dependencyMap = tmp4;
  let obj = navigation(18485);
  const tmp3 = onComplete;
  const setPicks = navigation(20287).useInterestPickerPicks().setPicks;
  noop = noop.useRef(false);
  items = [navigation, onComplete, setPicks];
  onComplete = noop.useCallback((arg0, arg1) => {
    if (!ref.current) {
      tmp.current = true;
      setPicks(arg0);
      if (null == onComplete) {
        const obj2 = { tags: { reason: "missing_on_complete" } };
        SentryUtilsDefault.captureMessage("waterwheels picker step missing completion callback", obj2);
        navigation.goBack();
      } else {
        tmp5(arg1);
      }
    }
  }, items);
  const items1 = [tmp4, onComplete];
  const effect = noop.useEffect(() => {
    if (null == closure_2) {
      callback([], true);
    }
  }, items1);
  let tmp7 = null;
  if (null != tmp4) {
    tmp7 = null;
    if (null != interestPickerGameList) {
      const obj3 = {
        arm: interestPickerGameList,
        catalog: tmp4,
        discoverEnabled: setPicks(
          noop.useState(() =>
            navigation(closure_2[3]).getWaterwheelsDiscoverEnabled("nuf_interest_picker_step", false),
          ),
          1,
        )[0],
        onComplete,
      };
      tmp7 = onComplete(tmp3(20291), obj3);
    }
  }
  return tmp7;
}
