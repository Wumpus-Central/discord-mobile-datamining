// discord_app/design/components/AnimatedAsset/native/useAnimatedAssetPadColor.tsx
import useToken from "../../../tokens/native/useToken.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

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
