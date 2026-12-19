// discord_app/modules/markup/native/InlineCustomEmojiLayout.android.tsx
import _mod17 from "../../../../_runtime/metro/00017__.js";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import useFontScale from "../../screen/native/useFontScale.tsx";
import NativeFontModuleDefault from "../../../../discord_common/js/packages/rtn-codegen/js/NativeFontModule.tsx";
import DimensionsStore from "../../screen/native/DimensionsStore.android.tsx";
import size from "../../../../_runtime/metro/00002__.js";

function getPixelRatio() {
  return PixelRatio.get();
}
const PixelRatio = _mod17.PixelRatio;
const map = new Map();
let result = size.fileFinishedImporting("modules/markup/native/InlineCustomEmojiLayout.android.tsx");

export const INLINE_CUSTOM_EMOJI_LINE_ANCHOR = "\u2060";
export function useInlineCustomEmojiLayout(textVariant) {
  heldHeight = dependencyMap;
  const fontScale = useFontScale.useFontScale();
  let result2 = globalThis;
  const combined = "" + textVariant + "/" + fontScale + "/" + DimensionsStore(getPixelRatio);
  value = map.get(combined);
  if (null != value) {
    return value;
  } else {
    ({ fontFamily, fontSize, lineHeight } = Text_Text.TextStyleSheet[textVariant]);
    viewHeight = importDefault;
    if (typeof NativeFontModuleDefault.getInlineEmojiMetrics === "function") {
      const inlineEmojiMetrics = viewHeight(5866).getInlineEmojiMetrics(fontFamily, fontSize, lineHeight);
      fontSize = result2.Math;
      fontFamily = inlineEmojiMetrics.lineAscent;
      const obj3 = {
        customEmojiSize: null,
        customEmojiWidth: null,
        customEmojiScale: null,
        customEmojiOffsetX: null,
        customEmojiOffsetY: null,
      };
      ({ height: obj4.customEmojiSize, width: obj4.customEmojiWidth } = inlineEmojiMetrics);
      obj3.customEmojiScale =
        fontSize.min(inlineEmojiMetrics.heldHeight, fontFamily + inlineEmojiMetrics.lineDescent) /
        inlineEmojiMetrics.viewHeight;
      lineHeight = inlineEmojiMetrics.heldWidth;
      obj3.customEmojiOffsetX = (lineHeight - inlineEmojiMetrics.viewWidth) / 2;
      ({ heldHeight, viewHeight } = inlineEmojiMetrics);
      obj3.customEmojiOffsetY =
        heldHeight - viewHeight / 2 - (inlineEmojiMetrics.lineAscent - inlineEmojiMetrics.lineDescent) / 2;
      let obj5 = obj3;
      const viewHeightResult = viewHeight(5866);
    } else {
      const value2 = PixelRatio.get();
      const _Math = Math;
      const _Math2 = Math;
      const result = Math.ceil(Math.round(fontSize * value2) + 0.01 * value2) / value2;
      const _Math3 = Math;
      const result1 = Math.floor(viewHeight(5866).getScaledHeightForText(result) * value2) / value2;
      const _Math4 = Math;
      const diff = result1 - 1 / value2;
      const viewHeightResult1 = viewHeight(5866);
      const bound = Math.min(diff, viewHeight(5866).getScaledHeightForText(lineHeight) / 2);
      obj5 = {
        customEmojiSize: fontSize,
        customEmojiWidth: fontSize,
        customEmojiScale: bound / result,
        customEmojiOffsetX: (result1 - result) / 2,
        customEmojiOffsetY: result1 - result / 2 - bound / 2,
      };
      const viewHeightResult2 = viewHeight(5866);
    }
    result2 = map.set(combined, obj5);
  }
}
