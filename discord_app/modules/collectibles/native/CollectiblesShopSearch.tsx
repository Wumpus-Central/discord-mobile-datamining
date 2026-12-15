// === Module 18201: CollectiblesShopSearch ===

// Module 18201 (CollectiblesShopSearch)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1113 */;
import useNavigation from "useNavigation" /* 1506 */;
import ArrowLargeLeftIcon from "ArrowLargeLeftIcon" /* 6953 */;
import IconButton from "IconButton" /* 8172 */;
import useYouBarSettingsSafeArea from "useYouBarSettingsSafeArea" /* 14192 */;
import useCollectiblesShopSearchRequests from "useCollectiblesShopSearchRequests" /* 18202 */;
import CollectiblesShopSearchResultsDefault from "CollectiblesShopSearchResults" /* 18206 */;
import noop from "module_19" /* 19 */;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5307);
let closure_7 = createStyles.createStyles((paddingTop) => {
  const obj = { container: { flex: 1 }, topRow: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingTop, paddingBottom: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16 } };
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopSearch.tsx");

export default function _default() {
  const stackNavigation = useNavigation.useStackNavigation();
  const tmp2 = closure_7(useYouBarSettingsSafeArea.useYouBarSettingsCustomHeaderPaddingTop());
  const collectiblesShopSearchRequests = useCollectiblesShopSearchRequests.useCollectiblesShopSearchRequests();
  items = [stackNavigation];
  const obj4 = { style: tmp2.container, children: null };
  const obj5 = { style: tmp2.topRow, children: null };
  const callback = noop.useCallback(() => {
    stackNavigation.goBack();
  }, items);
  const obj6 = { variant: "tertiary", size: "md", accessibilityLabel: null, icon: null, onPress: null };
  const intl = util.intl;
  obj6.accessibilityLabel = intl.string(util.t["13/7kX"]);
  obj6.icon = hasOwnProperty(ArrowLargeLeftIcon.ArrowLargeLeftIcon, { size: "md", color: "redesign-button-tertiary-text" });
  obj6.onPress = callback;
  obj5.children = hasOwnProperty(IconButton.IconButton, obj6);
  const items1 = [hasOwnProperty(View, obj5), hasOwnProperty(CollectiblesShopSearchResultsDefault, {})];
  obj4.children = items1;
  return timestampProducer(View, obj4);
};