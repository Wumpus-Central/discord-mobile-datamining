// === Module 5458: GraphicTypes ===

// Module 5458 (GraphicTypes)
import _mod5459 from "module_5459" /* 5459 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/design/components/Graphic/GraphicTypes.native.tsx");

export function isImage(type) {
  return "image" === type.type;
}
export function isRive(merged) {
  return "rive" === merged.type;
}
export function isAnimatedAsset(graphic) {
  return "animated-asset" === graphic.type;
}
export function isIllustration(graphic) {
  return "illustration" === graphic.type;
}
export function getGraphicOwnAspectRatio(graphic) {
  if ("animated-asset" === graphic.type) {
    let animatedAssetAspectRatio = _mod5459.getAnimatedAssetAspectRatio(graphic.animation);
  } else if ("illustration" === graphic.type) {
    animatedAssetAspectRatio = _mod5459.getIllustrationAspectRatio(graphic.illustration);
  }
  return animatedAssetAspectRatio;
}