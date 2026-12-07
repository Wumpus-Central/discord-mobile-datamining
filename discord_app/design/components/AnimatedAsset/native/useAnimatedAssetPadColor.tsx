// === Module 17908: useAnimatedAssetPadColor ===

// Module 17908 (useAnimatedAssetPadColor)
import useToken from "useToken" /* 5699 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("design/components/AnimatedAsset/native/useAnimatedAssetPadColor.tsx");

export function useAnimatedAssetPadColor(padColor) {
  let tmp = padColor;
  let tmp2;
  if (typeof padColor !== "string") {
    tmp2 = tmp;
  }
  let str = useToken.useToken(tmp2);
  if (typeof tmp !== "string") {
    if (str == null) {
      str = "transparent";
    }
    tmp = str;
  }
  return tmp;
}