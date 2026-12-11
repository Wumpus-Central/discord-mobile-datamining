// discord_common/js/packages/design/components/Graphic/GraphicTypes.native.tsx
import size from "../../../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting(
  "../discord_common/js/packages/design/components/Graphic/GraphicTypes.native.tsx",
);

export function isImage(type) {
  return "image" === type.type;
}
export function isRive(merged) {
  return "rive" === merged.type;
}
export function isAnimatedAsset(graphic) {
  return "animated-asset" === graphic.type;
}
