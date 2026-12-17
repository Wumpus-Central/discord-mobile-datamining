// discord_app/modules/frames/utils/isShareSurface.tsx
import EmbeddedSurfaceType from "../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/frames/utils/isShareSurface.tsx");

export default function isShareSurface(type) {
  type = undefined;
  if (type != null) {
    type = type.type;
  }
  let tmp2 = type === EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO;
  if (!tmp2) {
    let tmp3 = null != type;
    if (tmp3) {
      tmp3 = "shareModalId" in type;
    }
    if (tmp3) {
      tmp3 = null != type.shareModalId;
    }
    tmp2 = tmp3;
  }
  return tmp2;
}
