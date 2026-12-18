// discord_app/modules/screen/native/useScaledTextLineHeight.android.tsx
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import useFontScale from "useFontScale.tsx";
import NativeFontModuleDefault from "../../../../discord_common/js/packages/rtn-codegen/js/NativeFontModule.tsx";
import size from "../../../../_runtime/metro/00002__.js";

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
