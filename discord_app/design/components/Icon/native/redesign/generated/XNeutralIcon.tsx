// === Module 8587: XNeutralIcon ===

// Module 8587 (XNeutralIcon)
import BaseIconImage from "BaseIconImage" /* 5957 */;
import _mod8588 from "module_8588" /* 8588 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Icon/native/redesign/generated/XNeutralIcon.tsx");

export function XNeutralIcon(color) {
  let str = color.color;
  if (str === undefined) {
    str = "#4E5058";
  }
  const merged = Object.assign(color, Object.assign({ style: 0, color: 0 }));
  const merged1 = Object.assign(merged);
  return jsx(BaseIconImage.BaseIconImage, { source: _mod8588, color: str, style: color.style });
}