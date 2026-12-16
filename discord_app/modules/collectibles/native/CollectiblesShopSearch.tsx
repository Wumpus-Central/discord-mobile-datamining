// === Module 18204: CollectiblesShopSearch ===

// Module 18204 (CollectiblesShopSearch)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1114 */;
import useNavigation from "useNavigation" /* 1507 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1635 */;
import ArrowLargeLeftIcon from "ArrowLargeLeftIcon" /* 6959 */;
import IconButton from "IconButton" /* 8178 */;
import useCollectiblesShopSearchRequests from "useCollectiblesShopSearchRequests" /* 18205 */;
import CollectiblesShopSearchResultsDefault from "CollectiblesShopSearchResults" /* 18209 */;
import noop from "module_19" /* 19 */;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5310);
let closure_7 = createStyles.createStyles((paddingTop) => {
  const obj = { container: { flex: 1 }, topRow: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingTop, paddingBottom: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16 } };
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopSearch.tsx");

export default function _default() {
  const stackNavigation = useNavigation.useStackNavigation();
  const tmp2 = closure_7(useSafeAreaInsetsDefault().top);
  const collectiblesShopSearchRequests = useCollectiblesShopSearchRequests.useCollectiblesShopSearchRequests();
  items = [stackNavigation];
  const obj3 = { style: tmp2.container, children: null };
  const obj4 = { style: tmp2.topRow, children: null };
  const callback = noop.useCallback(() => {
    stackNavigation.goBack();
  }, items);
  const obj5 = { variant: "tertiary", size: "md", accessibilityLabel: null, icon: null, onPress: null };
  const intl = util.intl;
  obj5.accessibilityLabel = intl.string(util.t["13/7kX"]);
  obj5.icon = hasOwnProperty(ArrowLargeLeftIcon.ArrowLargeLeftIcon, { size: "md", color: "redesign-button-tertiary-text" });
  obj5.onPress = callback;
  obj4.children = hasOwnProperty(IconButton.IconButton, obj5);
  const items1 = [hasOwnProperty(View, obj4), hasOwnProperty(CollectiblesShopSearchResultsDefault, {})];
  obj3.children = items1;
  return timestampProducer(View, obj3);
};