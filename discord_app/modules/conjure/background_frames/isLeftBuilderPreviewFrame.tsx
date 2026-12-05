// === Module 16304: isLeftBuilderPreviewFrame ===

// Module 16304 (isLeftBuilderPreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 7767 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12116 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 15028 */;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/background_frames/isLeftBuilderPreviewFrame.tsx");

export default function isLeftBuilderPreviewFrame(surface) {
  let result = conjurePreviewSurface.isConjurePreviewSurface(surface.surface);
  if (result) {
    result = isConjureApplicationDefault(surface.applicationId);
  }
  if (result) {
    result = ConjureBuilderPreviewStore.getBuilderPreviewApplicationId() !== surface.applicationId;
  }
  if (result) {
    result = conjurePreviewSurface.getConjureBuilderPreviewShownFrameId(surface.applicationId) === surface.id;
    const tmpResult = conjurePreviewSurface;
  }
  return result;
};