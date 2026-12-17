// discord_app/modules/display_name_styles/hooks/native/useMaxDisplayNameLineHeight.tsx
import GlobalUtils from "../../../../utils/GlobalUtils.tsx";
import utils_PlatformUtils from "../../../../../discord_common/js/shared/utils/PlatformUtils.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import useFontScale from "../../../screen/native/useFontScale.tsx";
import useScaledTextLineHeight from "../../../screen/native/useScaledTextLineHeight.android.tsx";
import UsernameWithEffects from "../../native/UsernameWithEffects.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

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
  return Math.ceil(
    Math.max(useScaledTextLineHeight.scaleLineHeight(lineHeight, fontScale), scaleLineHeightResult * closure_2) + num2,
  );
}
