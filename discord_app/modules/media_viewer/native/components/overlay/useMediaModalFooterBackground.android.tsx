// discord_app/modules/media_viewer/native/components/overlay/useMediaModalFooterBackground.android.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef671 from "../../../../../../_runtime/metro/00671__.js";
import useToken from "../../../../../design/tokens/native/useToken.tsx";
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/media_viewer/native/components/overlay/useMediaModalFooterBackground.android.tsx",
);

export default function useMediaModalFooterBackground() {
  const tmp = _modDef671;
  const tmp2 = _slicedToArray(tmp(useToken.useToken(nativeDefault.colors.THEME_LOCKED_BLUR_FALLBACK)).rgba(), 4);
  return {
    mediaModalFooterBackgroundColorRgba: { r: tmp2[0], g: tmp2[1], b: tmp2[2], a: tmp2[3] },
    MediaModalFooterUnderlay: "isArray",
  };
}
