// === Module 14335: PremiumGiftBackgroundSelectTile ===

// Module 14335 (PremiumGiftBackgroundSelectTile)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1114 */;
import _modDef2999 from "module_2999" /* 2999 */;
import FastImageDefault from "FastImage" /* 6121 */;
import _modDef14337 from "module_14337" /* 14337 */;
import _modDef14338 from "module_14338" /* 14338 */;
import _modDef14339 from "module_14339" /* 14339 */;
import _modDef14340 from "module_14340" /* 14340 */;
import _modDef14341 from "module_14341" /* 14341 */;
import _modDef14342 from "module_14342" /* 14342 */;
import _modDef14343 from "module_14343" /* 14343 */;
import _modDef14344 from "module_14344" /* 14344 */;
import _modDef14345 from "module_14345" /* 14345 */;
import noop from "module_19" /* 19 */;

require = fn;
get_ActivityIndicator = fn(17);
({ View: c3, Pressable: closure_4 } = get_ActivityIndicator);
const PremiumGiftStyles = fn(1394).PremiumGiftStyles;
const GIFT_STYLE_DESCRIPTIONS = fn(14336).GIFT_STYLE_DESCRIPTIONS;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const GIFT_STYLE_IMG = {};
GIFT_STYLE_IMG[PremiumGiftStyles.STANDARD_BOX] = { uri: _modDef14337 };
let obj2 = { uri: _modDef14337 };
GIFT_STYLE_IMG[PremiumGiftStyles.CAKE] = { uri: _modDef14338 };
let obj3 = { uri: _modDef14338 };
GIFT_STYLE_IMG[PremiumGiftStyles.CHEST] = { uri: _modDef14339 };
let obj4 = { uri: _modDef14339 };
GIFT_STYLE_IMG[PremiumGiftStyles.COFFEE] = { uri: _modDef14340 };
const obj5 = { uri: _modDef14340 };
GIFT_STYLE_IMG[PremiumGiftStyles.NITROWEEN_STANDARD] = { uri: _modDef14341 };
GIFT_STYLE_IMG[PremiumGiftStyles.SNOWGLOBE] = null;
GIFT_STYLE_IMG[PremiumGiftStyles.BOX] = null;
GIFT_STYLE_IMG[PremiumGiftStyles.CUP] = null;
const obj6 = { uri: _modDef14341 };
GIFT_STYLE_IMG[PremiumGiftStyles.SEASONAL_CAKE] = { uri: _modDef14342 };
const obj7 = { uri: _modDef14342 };
GIFT_STYLE_IMG[PremiumGiftStyles.SEASONAL_CHEST] = { uri: _modDef14343 };
const obj8 = { uri: _modDef14343 };
GIFT_STYLE_IMG[PremiumGiftStyles.SEASONAL_COFFEE] = { uri: _modDef14344 };
const obj9 = { uri: _modDef14344 };
GIFT_STYLE_IMG[PremiumGiftStyles.SEASONAL_STANDARD_BOX] = { uri: _modDef14345 };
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