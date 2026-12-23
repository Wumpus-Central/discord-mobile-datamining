// === Module 15231: useMaxDisplayNameLineHeight ===

// Module 15231 (useMaxDisplayNameLineHeight)
import GlobalUtils from "GlobalUtils" /* 1258 */;
import utils_PlatformUtils from "utils/PlatformUtils" /* 1363 */;
import Text_Text from "Text/Text" /* 5925 */;
import useFontScale from "useFontScale" /* 5946 */;
import useScaledTextLineHeight from "useScaledTextLineHeight" /* 5963 */;
import UsernameWithEffects from "UsernameWithEffects" /* 10666 */;
import size from "module_2" /* 2 */;

const items = [...Object.values(UsernameWithEffects.DISPLAY_NAME_FONT_LINE_HEIGHT_RATIOS)];
let closure_2 = Math.max.apply(items);
const values = Object.values(UsernameWithEffects.EFFECT_STROKE_BASES);
const items1 = [...values.filter(GlobalUtils.isNotNullish)];
let closure_3 = Math.max.apply(items1);
const result = size.fileFinishedImporting("modules/display_name_styles/hooks/native/useMaxDisplayNameLineHeight.tsx");

export function useMaxDisplayNameLineHeight(c9) {
  const fontScale = useFontScale.useFontScale();
  ({ fontSize, lineHeight } = Text_Text.TextStyleSheet[c9]);
  let num = fontSize;
  if (fontSize == null) {
    num = 0;
  }
  const scaleLineHeightResult = useScaledTextLineHeight.scaleLineHeight(num, fontScale);
  let num2 = 0;
  if (tmpResult.isIOS()) {
    if (fontSize == null) {
      fontSize = 0;
    }
    num2 = UsernameWithEffects.calculateStrokeWidth(closure_3, fontSize);
    const tmpResult3 = UsernameWithEffects;
  }
  tmpResult = utils_PlatformUtils;
  return Math.ceil(Math.max(useScaledTextLineHeight.scaleLineHeight(lineHeight, fontScale), scaleLineHeightResult * closure_2) + num2);
}