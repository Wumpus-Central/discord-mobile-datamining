// === Module 17021: EmojiSmilingFaceWithSunglassesIcon ===

// Module 17021 (EmojiSmilingFaceWithSunglassesIcon)
import nativeDefault from "native" /* 575 */;
import BaseIconImage from "BaseIconImage" /* 5730 */;
import _mod17022 from "module_17022" /* 17022 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Icon/native/redesign/generated/EmojiSmilingFaceWithSunglassesIcon.tsx");

export function EmojiSmilingFaceWithSunglassesIcon(color) {
  let INTERACTIVE_ICON_DEFAULT = color.color;
  if (INTERACTIVE_ICON_DEFAULT === undefined) {
    INTERACTIVE_ICON_DEFAULT = nativeDefault.colors.INTERACTIVE_ICON_DEFAULT;
  }
  const merged = Object.assign(color, Object.assign({ style: 0, color: 0 }));
  const merged1 = Object.assign(merged);
  return jsx(BaseIconImage.BaseIconImage, { source: _mod17022, color: INTERACTIVE_ICON_DEFAULT, style: color.style });
}