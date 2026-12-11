// discord_app/modules/user_settings/family_center/native/UserSettingsFamilyCenter.tsx
import DispatcherDefault from "../../../../Dispatcher.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import _modDef2879 from "../../../parent_tools/FamilyCenter.messages.js";
import AccessibilityAnnouncer2 from "../../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import AgeGateModalActionCreators from "../../../age_gate/AgeGateModalActionCreators.tsx";
import MonitoringAgentDefault from "../../../monitoring/MonitoringAgent.tsx";
import MetricEvents from "../../../../../discord_common/js/shared/shared-constants/MetricEvents.tsx";
import CircleErrorIcon from "../../../../design/components/Icon/native/redesign/generated/CircleErrorIcon.tsx";
import FamilyCenterActionCreatorsDefault from "../../../parent_tools/FamilyCenterActionCreators.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import FamilyCenterStore from "../../../parent_tools/FamilyCenterStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";

require = fn;
function FamilyCenterLoading() {
  const tmp = closure_18();
  return state(Stack_Stack.Stack, {
    justify: "center",
    align: "center",
    style: closure_18().loadingContainer,
    children: state(hasOwnProperty, {}),
  });
}
function FamilyCenterLoadError() {
  const tmp = closure_18();
  const intl = util.intl;
  const stringResult = intl.string(_modDef2879.nGX8Co);
  require = stringResult;
  items = [stringResult];
  const effect = noop.useEffect(() => {
    const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
    AccessibilityAnnouncer.announce(stringResult, "assertive");
  }, items);
  const obj = {
    justify: "center",
    align: "center",
    spacing: nativeDefault.space.PX_24,
    style: tmp.loadErrorContainer,
    children: null,
  };
  const obj2 = { align: "center", spacing: nativeDefault.space.PX_12, children: null };
  const items1 = [
    closure_13(CircleErrorIcon.CircleErrorIcon, { size: "lg", color: nativeDefault.colors.ICON_FEEDBACK_CRITICAL }),
    closure_13(Text_Text.Text, {
      variant: "body-md/medium",
      color: "text-strong",
      style: tmp.loadErrorText,
      children: stringResult,
    }),
  ];
  obj2.children = items1;
  const items2 = [closure_14(Stack_Stack.Stack, obj2)];
  const obj5 = { text: null, onPress: null };
  const intl2 = util.intl;
  obj5.text = intl2.string(util.t["7NqTJn"]);
  obj5.onPress = function onPress() {
    return FamilyCenterActionCreatorsDefault.initialPageLoad();
  };
  items2[1] = closure_13(components_Button_Button.Button, obj5);
  obj.children = items2;
  return closure_14(Stack_Stack.Stack, obj);
}
function FamilyCenter() {
  let tmp = closure_18();
  navigation = navigation(isLoading[18]).useNavigation();
  let obj = navigation(isLoading[18]);
  const tmp6 = familyCenterInitialized(isLoading[19]);
  const acceptedRequestsCount = navigation(isLoading[21]).useAcceptedRequestsCount();
  const tmp8 = familyCenterInitialized(isLoading[22])();
  const selectedTab = familyCenterInitialized(isLoading[23])().selectedTab;
  let obj2 = navigation(isLoading[21]);
  const selectedTeenId = navigation(isLoading[24]).useSelectedTeenId();
  let obj3 = navigation(isLoading[24]);
  items = [setActiveIndex];
  const stateFromStoresObject = navigation(isLoading[25]).useStateFromStoresObject(items, () => ({
    familyCenterInitialized: setActiveIndex.getIsInitialized(),
    isLoading: setActiveIndex.isLoading(),
    hasLoadFailed: setActiveIndex.hasInitialLoadFailed(),
  }));
  familyCenterInitialized = stateFromStoresObject.familyCenterInitialized;
  isLoading = stateFromStoresObject.isLoading;
  const hasLoadFailed = stateFromStoresObject.hasLoadFailed;
  const currentUser = obj9.getCurrentUser();
  let obj4 = navigation(isLoading[25]);
  noop = tmp12;
  let tmp13 = familyCenterInitialized;
  if (familyCenterInitialized) {
    tmp13 = !isLoading;
  }
  if (tmp13) {
    tmp13 = !hasLoadFailed;
  }
  if (tmp13) {
    tmp13 = null != currentUser;
  }
  if (tmp13) {
    tmp13 = !tmp12;
  }
  if (tmp13) {
    tmp13 = !obj5.useConfig({ location: "family_center_age_gate" }).enabled;
  }
  closure_4 = tmp13;
  const tmp14 = familyCenterInitialized(isLoading[27])();
  const width = tmp14.width;
  let num = 0;
  ({ ref, onLayout } = tmp14);
  if (undefined !== width) {
    num = width;
  }
  obj5 = familyCenterInitialized(isLoading[26]);
  const obj6 = { items: null, onPageChange: null, pageWidth: null, defaultIndex: null };
  const obj7 = { label: null, id: null, page: null };
  const intl = tmp2(tmp3[9]).intl;
  obj7.label = intl.string(familyCenterInitialized(isLoading[10]).bdBmqy);
  obj7.id = FamilyCenterSubPages.ACTIVITY;
  obj7.page = closure_13(familyCenterInitialized(isLoading[29]), {});
  const items1 = [obj7];
  const obj8 = { label: null, id: null, page: null };
  const intl2 = tmp2(tmp3[9]).intl;
  obj8.label = intl2.string(familyCenterInitialized(isLoading[10])["gVWG+6"]);
  obj8.id = FamilyCenterSubPages.REQUESTS;
  obj8.page = closure_13(familyCenterInitialized(isLoading[30]), {});
  items1[1] = obj8;
  obj6.items = items1;
  obj6.onPageChange = function onPageChange(arg0) {
    return familyCenterInitialized(isLoading[16]).selectTab(items[arg0]);
  };
  obj6.pageWidth = num;
  obj6.defaultIndex = items.indexOf(selectedTab);
  const segmentedControlState = navigation(isLoading[28]).useSegmentedControlState(obj6);
  const index = items.indexOf(selectedTab);
  setActiveIndex = segmentedControlState.setActiveIndex;
  const items2 = [index, setActiveIndex];
  const effect = noop.useEffect(() => {
    if (index >= 0) {
      setActiveIndex(tmp, false);
    }
  }, items2);
  obj9 = { ageGroup: tmp8, numOfAcceptedRequests: acceptedRequestsCount, selectedTab, selectedTeenId };
  const tmp2Result = navigation(isLoading[28]);
  const effect1 = noop.useEffect(() => {
    closure_8.current = obj9;
  });
  const items3 = [familyCenterInitialized, null != tmp8];
  const effect2 = noop.useEffect(() => {
    if (familyCenterInitialized) {
      if (closure_3) {
        ({ ageGroup, numOfAcceptedRequests, selectedTab, selectedTeenId } = ref.current);
        const obj2 = {
          is_considered_adult: "adult" === ageGroup,
          num_of_accepted_links: numOfAcceptedRequests,
          selected_teen_id: selectedTeenId,
          initial_page: closure_2_11[selectedTab],
          source: constants.SETTINGS,
        };
        AnalyticsUtilsDefault.track(AnalyticEvents.FAMILY_CENTER_VIEWED, obj2);
        const obj4 = { name: MetricEvents.MetricEvents.FAMILY_CENTER_VIEW };
        MonitoringAgentDefault.increment(obj4);
      }
    }
  }, items3);
  familyCenterInitialized(isLoading[34])(() => {
    let canRefetchResult = !isLoading;
    if (!isLoading) {
      canRefetchResult = FamilyCenterStore.canRefetch();
    }
    if (canRefetchResult) {
      FamilyCenterActionCreatorsDefault.initialPageLoad();
    }
  });
  familyCenterInitialized(isLoading[35])();
  ref = noop.useRef(obj9);
  const onAgeGroupChange = navigation(isLoading[36]).useOnAgeGroupChange(() =>
    familyCenterInitialized(isLoading[16]).initialPageLoad({ showLoading: false }),
  );
  noop.useRef(false);
  const items4 = [tmp13];
  const effect3 = noop.useEffect(() => {
    let tmp = closure_4;
    if (closure_4) {
      tmp = !ref2.current;
    }
    if (tmp) {
      ref2.current = true;
      AgeGateModalActionCreators.openAgeGateModal(AgeGateSource.FAMILY_CENTER);
    }
  }, items4);
  const items5 = [navigation];
  const effect4 = noop.useEffect(() => {
    function handleGateClose(arg0) {
      if (ref.current) {
        tmp2.current = false;
        if (true !== tmp) {
          handleGateClose.goBack();
        }
      }
    }
    const subscription = familyCenterInitialized(isLoading[38]).subscribe("AGE_GATE_MODAL_CLOSE", handleGateClose);
    return () => {
      DispatcherDefault.unsubscribe("AGE_GATE_MODAL_CLOSE", handleGateClose);
    };
  }, items5);
  if (tmp13) {
    return null;
  } else {
    const obj10 = {
      value: tmp6(familyCenterInitialized(isLoading[20]).FAMILY_CENTER).analyticsLocations,
      children: null,
    };
    let obj11 = { style: tmp.container, ref, onLayout, children: null };
    const obj12 = { style: tmp.segmentedControlContainer, children: null };
    const obj13 = { state: segmentedControlState };
    obj12.children = closure_13(tmp2(tmp3[39]).SegmentedControl, obj13);
    const items6 = [closure_13(closure_4, obj12)];
    let obj14 = { style: tmp.container, children: null };
    if (hasLoadFailed) {
      let tmp15Result = closure_13(FamilyCenterLoadError, {});
    } else if (isLoading) {
      tmp15Result = closure_13(FamilyCenterLoading, {});
    } else {
      const obj15 = { state: segmentedControlState };
      tmp15Result = closure_13(tmp2(tmp3[40]).SegmentedControlPages, obj15);
    }
    obj14.children = tmp15Result;
    obj14 = closure_13(tmp27, obj14);
    items6[1] = obj14;
    obj11.children = items6;
    obj11 = closure_14(tmp27, obj11);
    obj10.children = obj11;
    closure_13(tmp2(tmp3[19]).AnalyticsLocationProvider, obj10);
  }
  const tmp2Result2 = navigation(isLoading[36]);
}
get_ActivityIndicator = fn(17);
({ View: closure_4, ActivityIndicator: hasOwnProperty } = get_ActivityIndicator);
const AnalyticEvents = fn(1071).AnalyticEvents;
const AgeGateSource = fn(1096).AgeGateSource;
const FamilyCenterConstants = fn(8337);
({
  FamilyCenterPageLocationAnalyticsIds: closure_10,
  FamilyCenterSubPageAnalyticsIds: closure_11,
  FamilyCenterSubPages,
} = FamilyCenterConstants);
const jsxProd = fn(21);
({ jsx: map1, jsxs: closure_14 } = jsxProd);
let items = [,];
({ ACTIVITY: arr[0], REQUESTS: arr[1] } = FamilyCenterSubPages);
const createStyles = fn(5238);
let obj2 = {
  container: { display: "flex", flex: 1 },
  segmentedControlContainer: { paddingTop: nativeDefault.space.PX_16, paddingHorizontal: nativeDefault.space.PX_16 },
  loadingContainer: { minHeight: "100%" },
  loadErrorContainer: null,
  loadErrorText: null,
};
let obj3 = { paddingTop: nativeDefault.space.PX_16, paddingHorizontal: nativeDefault.space.PX_16 };
obj2.loadErrorContainer = { flex: 1, paddingHorizontal: nativeDefault.space.PX_16 };
obj2.loadErrorText = { textAlign: "center" };
let closure_18 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/UserSettingsFamilyCenter.tsx");

export default function FamilyCenterContainer() {
  return state(FamilyCenter, {});
}
