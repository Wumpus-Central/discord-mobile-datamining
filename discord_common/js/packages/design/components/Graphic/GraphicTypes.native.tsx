// === Module 5430: GraphicTypes ===

// Module 5430 (GraphicTypes)
import _mod5431 from "module_5431" /* 5431 */;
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
    let animatedAssetAspectRatio = _mod5431.getAnimatedAssetAspectRatio(graphic.animation);
  } else if ("illustration" === graphic.type) {
    animatedAssetAspectRatio = _mod5431.getIllustrationAspectRatio(graphic.illustration);
  }
  return animatedAssetAspectRatio;
}