// === Module 15894: UserProfileWidgetAddActionSheet ===

// Module 15894 (UserProfileWidgetAddActionSheet)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1113 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1634 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import Text_Text from "Text/Text" /* 5762 */;
import TableRowGroup from "TableRowGroup" /* 6947 */;
import BottomSheetModal from "BottomSheetModal" /* 6995 */;
import BottomSheetTitleHeader from "BottomSheetTitleHeader" /* 7651 */;
import ActionSheet from "ActionSheet" /* 7708 */;
import SegmentedControlState from "SegmentedControlState" /* 9281 */;
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9724 */;
import Tabs_Tabs from "Tabs/Tabs" /* 13630 */;
import SegmentedControlPages from "SegmentedControlPages" /* 13633 */;
import UserWidgetLimits from "UserWidgetLimits" /* 14981 */;
import useConjureServerWidgetOffersDefault from "useConjureServerWidgetOffers" /* 15868 */;
import useIsWidgetLimitReachedDefault from "useIsWidgetLimitReached" /* 15873 */;
import turnOnConjureServerWidgetDefault from "turnOnConjureServerWidget" /* 15879 */;
import UserProfileWidgetOptionAddButtonDefault from "UserProfileWidgetOptionAddButton" /* 15881 */;
import useAddProfileWidgetDefault from "useAddProfileWidget" /* 15890 */;
import ConjureCustomWidget from "ConjureCustomWidget" /* 15891 */;
import UserProfileWidgetOptionConjureButtonDefault from "UserProfileWidgetOptionConjureButton" /* 15892 */;
import useStableAddableWidgetsDefault from "useStableAddableWidgets" /* 15895 */;
import UserProfileAddableWidgetCategories from "UserProfileAddableWidgetCategories" /* 15896 */;
import _slicedToArray from "module_32" /* 32 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
function WidgetCategoryEmptyState(tabName) {
  const tmp = closure_9();
  const obj = { style: tmp.emptyState, children: null };
  const obj2 = { variant: "body-md/medium", color: "text-subtle", style: tmp.emptyStateText, children: null };
  const intl = util.intl;
  obj2.children = intl.formatToPlainString(util.t.mcdIFp, { tabName: tabName.tabName });
  obj.children = timestampProducer(Text_Text.Text, obj2);
  return timestampProducer(View, obj);
}
function WidgetOptionsScrollView(children) {
  const obj = { contentContainerStyle: null, children: children.children };
  items = [closure_9().list, { paddingBottom: useSafeAreaInsetsDefault().bottom }];
  obj.contentContainerStyle = items;
  return timestampProducer(BottomSheetModal.BottomSheetScrollView, obj);
}
function WidgetOptionsList(widgets) {
  widgets = widgets.widgets;
  closure_0 = useAddProfileWidgetDefault();
  let obj = { children: null };
  items = [
    widgets.map((widget) => {
      const obj = {
        widget,
        onPress() {
          return widget(widget);
        },
        padding: nativeDefault.space.PX_12
      };
      return closure_1_6(UserProfileWidgetOptionAddButtonDefault, obj, widget.getUniqueKey());
    }),
    widgets.children
  ];
  obj.children = items;
  return closure_7(WidgetOptionsScrollView, obj);
}
function InterestsOptionsPage(widgets) {
  widgets = widgets.widgets;
  const canConjureCustomWidget = ConjureCustomWidget.useCanConjureCustomWidget(UserProfileWidgetAddActionSheet);
  let isConjureMobileEnabled = ConjureMobileExperiment.useIsConjureMobileEnabled(canConjureCustomWidget, UserProfileWidgetAddActionSheet);
  if (0 === widgets.length) {
    if (!isConjureMobileEnabled) {
      const obj3 = { tabName: widgets.tabName };
      let tmp7Result = timestampProducer(WidgetCategoryEmptyState, obj3);
    }
    return tmp7Result;
  }
  const obj4 = { widgets, children: null };
  if (isConjureMobileEnabled) {
    isConjureMobileEnabled = timestampProducer(UserProfileWidgetOptionConjureButtonDefault, {});
  }
  obj4.children = isConjureMobileEnabled;
  tmp7Result = timestampProducer(WidgetOptionsList, obj4);
}
function GameStatsOptionsPage(widgets) {
  widgets = widgets.widgets;
  if (0 === widgets.length) {
    const obj2 = { tabName: tmp };
    let tmp4 = timestampProducer(WidgetCategoryEmptyState, obj2);
  } else {
    const obj = { widgets };
    tmp4 = timestampProducer(WidgetOptionsList, obj);
  }
  return tmp4;
}
function hideSheet() {
  ActionSheetActionCreatorsDefault.hideActionSheet("UserProfileWidgetAddActionSheet");
}
function ServerWidgetOptionRow(widget) {
  widget = widget.widget;
  const getOrFetchApplication = widget(7672).useGetOrFetchApplication(widget.applicationId);
  let str;
  if (getOrFetchApplication != null) {
    str = getOrFetchApplication.name;
  }
  if (str == null) {
    str = "";
  }
  const obj2 = { icon: null, label: null, subLabel: null, onPress: null };
  const obj = widget(7672);
  obj2.icon = closure_6(widget(6856).TableRow.Icon, { IconComponent: widget(13114).CirclePlusIcon });
  obj2.label = str;
  const intl = tmp(1113).intl;
  obj2.subLabel = intl.formatToPlainString(_modDef4381.ZZywee, { applicationName: str });
  obj2.onPress = function onPress() {
    return turnOnConjureServerWidgetDefault(widget.applicationId, hideSheet);
  };
  return closure_6(widget(6856).TableRow, obj2);
}
function ServerWidgetsOptionsPage(offers) {
  offers = offers.offers;
  if (0 === offers.length) {
    const obj2 = { tabName: tmp };
    let tmp4 = timestampProducer(WidgetCategoryEmptyState, obj2);
  } else {
    const obj = {
      children: offers.map((widgets) => {
          widgets = widgets.widgets;
          ({ guildId, guildName } = widgets);
          return closure_1_6(TableRowGroup.TableRowGroup, { title: guildName, hasIcons: true, children: widgets.map((widget) => closure_1_6(closure_1_16, { widget }, widget.getUniqueKey())) }, guildId);
        })
    };
    tmp4 = timestampProducer(WidgetOptionsScrollView, obj);
  }
  return tmp4;
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const UserProfileWidgetAddActionSheet = "UserProfileWidgetAddActionSheet";
const createStyles = fn(5242);
let obj2 = { container: { flex: 1, gap: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_8 }, tabs: null, list: null, emptyState: null, emptyStateText: null };
let obj3 = { flex: 1, gap: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_8 };
obj2.tabs = { marginHorizontal: -nativeDefault.space.PX_16 };
let obj4 = { marginHorizontal: -nativeDefault.space.PX_16 };
obj2.list = { gap: nativeDefault.space.PX_12 };
const obj5 = { gap: nativeDefault.space.PX_12 };
obj2.emptyState = { paddingVertical: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_16 };
obj2.emptyStateText = { textAlign: "center" };
let closure_9 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetAddActionSheet.tsx");

export default function UserProfileWidgetAddActionSheet() {
  const tmp = closure_9();
  const tmp4 = useIsWidgetLimitReachedDefault();
  [tmp6, require] = noop.useState(0);
  const tmp7 = useStableAddableWidgetsDefault();
  importDefault = tmp7;
  items = [tmp7];
  const memo = noop.useMemo(() => UserProfileAddableWidgetCategories.partitionAddableWidgets(closure_1), items);
  ({ interestsWidgets, applicationWidgets } = memo);
  const arr2 = useConjureServerWidgetOffersDefault();
  const tmp9 = _slicedToArray(noop.useState(false), 2);
  const first = tmp9[0];
  let tmp11 = arr2.length > 0;
  if (tmp11) {
    tmp11 = !first;
  }
  if (tmp11) {
    tmp9[1](true);
  }
  const intl = util.intl;
  const stringResult = intl.string(util.t.NpchGq);
  const intl2 = util.intl;
  const stringResult1 = intl2.string(util.t.EKR8Ps);
  const intl3 = util.intl;
  const stringResult2 = intl3.string(_modDef4381.OUrOHL);
  const tmp5 = _slicedToArray(noop.useState(0), 2);
  const obj3 = { pageWidth: tmp6, items: null };
  const obj2 = SegmentedControlState;
  const items1 = [{ id: "interests", label: stringResult, page: closure_6(InterestsOptionsPage, { widgets: interestsWidgets, tabName: stringResult }) }, ];
  const obj4 = { id: "interests", label: stringResult, page: closure_6(InterestsOptionsPage, { widgets: interestsWidgets, tabName: stringResult }) };
  items1[1] = { id: "gameStats", label: stringResult1, page: closure_6(GameStatsOptionsPage, { widgets: applicationWidgets, tabName: stringResult1 }) };
  if (first) {
    const obj6 = { id: "fromYourServers", label: stringResult2, page: null };
    const obj7 = { offers: arr2, tabName: stringResult2 };
    obj6.page = closure_6(ServerWidgetsOptionsPage, obj7);
    const items2 = [obj6];
    let items3 = items2;
  } else {
    items3 = [];
  }
  HermesBuiltin.arraySpread(items3, 2);
  obj3.items = items1;
  const segmentedControlState = obj2.useSegmentedControlState(obj3);
  const callback = noop.useCallback((nativeEvent) => {
    require(nativeEvent.nativeEvent.layout.width);
  }, []);
  const obj8 = { header: null, scrollable: true, startExpanded: true, children: null };
  const obj9 = { title: null };
  const intl4 = util.intl;
  obj9.title = intl4.string(util.t["grUgR+"]);
  obj8.header = closure_6(BottomSheetTitleHeader.BottomSheetTitleHeader, obj9);
  if (tmp4) {
    const obj10 = { style: tmp.emptyState, children: null };
    const obj11 = { variant: "body-md/medium", color: "text-subtle", style: tmp.emptyStateText, children: null };
    const intl5 = util.intl;
    const obj12 = { maxWidgets: UserWidgetLimits.USER_WIDGETS_MAX_LENGTH };
    obj11.children = intl5.formatToPlainString(util.t.PnKwcR, obj12);
    obj10.children = closure_6(Text_Text.Text, obj11);
    let tmp17Result = closure_6(View, obj10);
  } else {
    const obj13 = { style: tmp.container, onLayout: callback, children: null };
    const obj14 = { style: tmp.tabs, children: null };
    const obj15 = { state: segmentedControlState };
    obj14.children = closure_6(Tabs_Tabs.Tabs, obj15);
    const items4 = [closure_6(View, obj14), ];
    const obj16 = { state: segmentedControlState, bounces: false };
    items4[1] = closure_6(SegmentedControlPages.SegmentedControlPages, obj16);
    obj13.children = items4;
    tmp17Result = closure_7(View, obj13);
  }
  obj8.children = tmp17Result;
  return closure_6(ActionSheet.ActionSheet, obj8);
};