// === Module 18574: CollectiblesShopViewAllCategoryItemsHeader ===

// Module 18574 (CollectiblesShopViewAllCategoryItemsHeader)
import util from "util" /* 1114 */;
import useNavigation from "useNavigation" /* 1509 */;
import FastImageDefault from "FastImage" /* 6121 */;
import HeaderShared from "HeaderShared" /* 9285 */;
import _modDef9296 from "module_9296" /* 9296 */;
import useYouBarSettingsSafeArea from "useYouBarSettingsSafeArea" /* 14508 */;
import noop from "module_19" /* 19 */;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5398);
let closure_6 = createStyles.createStyles({ headerContainer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingBottom: 12, paddingLeft: 8 }, backButton: { flex: 1 }, logo: { flex: 2 }, logoImage: { height: 36 }, dummyRightButton: { flex: 1 } });
const size = fn(2);
const result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopViewAllCategoryItemsHeader.tsx");

export default function CollectiblesShopViewAllCategoryItemsHeader(arg0) {
  ({ logoUrl, buttonColor, categoryName } = arg0);
  const navigation = useNavigation.useStackNavigation();
  const tmp = closure_6();
  const obj3 = { style: null, children: null };
  const obj4 = {};
  const youBarSettingsCustomHeaderPaddingTop = useYouBarSettingsSafeArea.useYouBarSettingsCustomHeaderPaddingTop();
  const merged = Object.assign(tmp.headerContainer);
  obj4.paddingTop = youBarSettingsCustomHeaderPaddingTop;
  obj3.style = obj4;
  const obj5 = { style: tmp.backButton, children: null };
  const obj6 = { source: _modDef9296, color: buttonColor, accessibilityLabel: null, onPress: null };
  const intl = util.intl;
  obj6.accessibilityLabel = intl.string(util.t["13/7kX"]);
  obj6.onPress = function onPress() {
    navigation.goBack();
  };
  obj5.children = React4(HeaderShared.HeaderIconButton, obj6);
  items = [React4(View, obj5), , ];
  const obj7 = { style: tmp.logo, accessible: true, accessibilityRole: "header", accessibilityLabel: null, children: null };
  const intl2 = util.intl;
  obj7.accessibilityLabel = intl2.formatToPlainString(util.t.FNtLb3, { category: categoryName });
  obj7.children = React4(FastImageDefault, { resizeMode: "contain", style: tmp.logoImage, source: { uri: logoUrl }, accessibilityElementsHidden: true, importantForAccessibility: "no" });
  items[1] = React4(View, obj7);
  items[2] = React4(View, { style: tmp.dummyRightButton });
  obj3.children = items;
  return hasOwnProperty(View, obj3);
};