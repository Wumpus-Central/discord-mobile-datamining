// === Module 5459: ? ===

// Module 5459
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/design/components/Graphic/GraphicTypes.shared.tsx");

export function getAnimatedAssetAspectRatio(animation) {
  return animation.asset.width / animation.asset.height;
}
export const DEFAULT_ILLOCON_GRAPHIC_SIZE = 64;
export function isIlloconComponent(illustration) {
  return "illocon" === illustration.asset.kind;
}
export function getIllustrationAspectRatio(illustration) {
  if ("illocon" !== illustration.asset.kind) {
    return illustration.asset.width / illustration.asset.height;
  }
}