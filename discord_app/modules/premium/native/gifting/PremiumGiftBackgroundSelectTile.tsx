// === Module 14430: PremiumGiftBackgroundSelectTile ===

// Module 14430 (PremiumGiftBackgroundSelectTile)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1114 */;
import _modDef2999 from "module_2999" /* 2999 */;
import FastImageDefault from "FastImage" /* 6122 */;
import _modDef14432 from "module_14432" /* 14432 */;
import _modDef14433 from "module_14433" /* 14433 */;
import _modDef14434 from "module_14434" /* 14434 */;
import _modDef14435 from "module_14435" /* 14435 */;
import _modDef14436 from "module_14436" /* 14436 */;
import _modDef14437 from "module_14437" /* 14437 */;
import _modDef14438 from "module_14438" /* 14438 */;
import _modDef14439 from "module_14439" /* 14439 */;
import _modDef14440 from "module_14440" /* 14440 */;
import noop from "module_19" /* 19 */;

require = fn;
get_ActivityIndicator = fn(17);
({ View: c3, Pressable: closure_4 } = get_ActivityIndicator);
const PremiumGiftStyles = fn(1394).PremiumGiftStyles;
const GIFT_STYLE_DESCRIPTIONS = fn(14431).GIFT_STYLE_DESCRIPTIONS;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const GIFT_STYLE_IMG = {};
GIFT_STYLE_IMG[PremiumGiftStyles.STANDARD_BOX] = { uri: _modDef14432 };
let obj2 = { uri: _modDef14432 };
GIFT_STYLE_IMG[PremiumGiftStyles.CAKE] = { uri: _modDef14433 };
let obj3 = { uri: _modDef14433 };
GIFT_STYLE_IMG[PremiumGiftStyles.CHEST] = { uri: _modDef14434 };
let obj4 = { uri: _modDef14434 };
GIFT_STYLE_IMG[PremiumGiftStyles.COFFEE] = { uri: _modDef14435 };
const obj5 = { uri: _modDef14435 };
GIFT_STYLE_IMG[PremiumGiftStyles.NITROWEEN_STANDARD] = { uri: _modDef14436 };
GIFT_STYLE_IMG[PremiumGiftStyles.SNOWGLOBE] = null;
GIFT_STYLE_IMG[PremiumGiftStyles.BOX] = null;
GIFT_STYLE_IMG[PremiumGiftStyles.CUP] = null;
const obj6 = { uri: _modDef14436 };
GIFT_STYLE_IMG[PremiumGiftStyles.SEASONAL_CAKE] = { uri: _modDef14437 };
const obj7 = { uri: _modDef14437 };
GIFT_STYLE_IMG[PremiumGiftStyles.SEASONAL_CHEST] = { uri: _modDef14438 };
const obj8 = { uri: _modDef14438 };
GIFT_STYLE_IMG[PremiumGiftStyles.SEASONAL_COFFEE] = { uri: _modDef14439 };
const obj9 = { uri: _modDef14439 };
GIFT_STYLE_IMG[PremiumGiftStyles.SEASONAL_STANDARD_BOX] = { uri: _modDef14440 };
const createStyles = fn(5398);
let closure_9 = createStyles.createStyles((arg0) => {
  const size = { width: 78, height: 44, justifyContent: "center", marginEnd: nativeDefault.space.PX_8, marginStart: null };
  let num = 0;
  if (0 === arg0) {
    num = 20;
  }
  const obj = { container: size, selected: null, image: null };
  size.marginStart = num;
  const size1 = { position: "absolute", borderColor: nativeDefault.colors.TEXT_BRAND, borderRadius: nativeDefault.radii.sm, borderWidth: 2, flex: 1, width: 78, height: 44 };
  obj.selected = size1;
  obj.image = { width: 72, height: 38, alignSelf: "center" };
  return obj;
});
let size = fn(2);
const result = size.fileFinishedImporting("modules/premium/native/gifting/PremiumGiftBackgroundSelectTile.tsx");

export default function GiftBackgroundSelectTile(index) {
  ({ selected, giftStyle } = index);
  const tmp = closure_9(index.index);
  let tmp4Result = null;
  if (null != obj[giftStyle]) {
    obj = { "aria-label": null, "aria-selected": null, style: null, onPress: null, children: null };
    const intl = util.intl;
    const obj2 = { giftStyle: null };
    const intl2 = util.intl;
    obj2.giftStyle = intl2.string(GIFT_STYLE_DESCRIPTIONS[giftStyle]);
    obj["aria-label"] = intl.formatToPlainString(_modDef2999["+utqaz"], obj2);
    obj["aria-selected"] = selected;
    obj.style = tmp.container;
    obj.onPress = index.onPress;
    if (selected) {
      const obj3 = { style: tmp.selected };
      selected = timestampProducer(React3, obj3);
    }
    items = [selected, ];
    const obj4 = { resizeMode: "contain", style: tmp.image, source: tmp2 };
    items[1] = timestampProducer(FastImageDefault, obj4);
    obj.children = items;
    tmp4Result = metroImportDefault(React4, obj);
  }
  return tmp4Result;
};
export { GIFT_STYLE_IMG };