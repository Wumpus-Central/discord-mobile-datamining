// discord_app/modules/collectibles/native/CollectiblesShopSearch.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import useNavigation from "../../../design/components/Navigator/native/useNavigation.native.tsx";
import useSafeAreaInsetsDefault from "../../safe_area/useSafeAreaInsets.native.tsx";
import ArrowLargeLeftIcon from "../../../design/components/Icon/native/redesign/generated/ArrowLargeLeftIcon.tsx";
import IconButton from "../../../design/components/Button/native/IconButton.native.tsx";
import useCollectiblesShopSearchRequests from "hooks/useCollectiblesShopSearchRequests.tsx";
import CollectiblesShopSearchResultsDefault from "CollectiblesShopSearchResults.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5310);
let closure_7 = createStyles.createStyles((paddingTop) => {
  const obj = {
    container: { flex: 1 },
    topRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: nativeDefault.space.PX_8,
      paddingTop,
      paddingBottom: nativeDefault.space.PX_8,
      paddingHorizontal: nativeDefault.space.PX_16,
    },
  };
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
  obj5.icon = hasOwnProperty(ArrowLargeLeftIcon.ArrowLargeLeftIcon, {
    size: "md",
    color: "redesign-button-tertiary-text",
  });
  obj5.onPress = callback;
  obj4.children = hasOwnProperty(IconButton.IconButton, obj5);
  const items1 = [hasOwnProperty(View, obj4), hasOwnProperty(CollectiblesShopSearchResultsDefault, {})];
  obj3.children = items1;
  return timestampProducer(View, obj3);
}
