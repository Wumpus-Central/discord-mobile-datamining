// === Module 5893: useScaledTextLineHeight ===

// Module 5893 (useScaledTextLineHeight)
import Text_Text from "Text/Text" /* 5855 */;
import useFontScale from "useFontScale" /* 5876 */;
import NativeFontModuleDefault from "NativeFontModule" /* 5894 */;
import size from "module_2" /* 2 */;

const map = new Map();
let result = size.fileFinishedImporting("modules/screen/native/useScaledTextLineHeight.android.tsx");

export function scaleLineHeight(fontSize) {
  value = map.get(fontSize);
  if (null == value) {
    const scaledHeightForText = NativeFontModuleDefault.getScaledHeightForText(fontSize);
    const result = map.set(fontSize, scaledHeightForText);
    value = scaledHeightForText;
  }
  return value;
}
export function scaleTextLineHeight(GENERIC_HEADER_SUBTITLE_VARIANT, fontScale) {
  const lineHeight = Text_Text.TextStyleSheet[GENERIC_HEADER_SUBTITLE_VARIANT].lineHeight;
  value = map.get(lineHeight);
  if (null == value) {
    const scaledHeightForText = NativeFontModuleDefault.getScaledHeightForText(lineHeight);
    const result = map.set(lineHeight, scaledHeightForText);
    value = scaledHeightForText;
  }
  return value;
}
export function useScaledTextLineHeight(c7) {
  const fontScale = useFontScale.useFontScale();
  const lineHeight = Text_Text.TextStyleSheet[c7].lineHeight;
  value = map.get(lineHeight);
  if (null == value) {
    const scaledHeightForText = NativeFontModuleDefault.getScaledHeightForText(lineHeight);
    const result = map.set(lineHeight, scaledHeightForText);
    value = scaledHeightForText;
  }
  return value;
}