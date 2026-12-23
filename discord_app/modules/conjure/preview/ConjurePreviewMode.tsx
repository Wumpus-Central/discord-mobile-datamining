// === Module 11081: ConjurePreviewMode ===

// Module 11081 (ConjurePreviewMode)
import util from "util" /* 1114 */;
import _modDef4497 from "module_4497" /* 4497 */;

require = fn;
const obj = {};
obj[fn(5579).EmbeddedSurfaceType.APP_CHANNEL] = _modDef4497.xI4N6Q;
obj[fn(5579).EmbeddedSurfaceType.VOICE_CHANNEL] = _modDef4497.oWMDh6;
obj[fn(5579).EmbeddedSurfaceType.MAIN] = _modDef4497["0ICBnS"];
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/ConjurePreviewMode.tsx");

export const CONJURE_PREVIEW_MODE_ORDER = ["frame", "widget", "overlay", "bot"];
export function getPreviewFrameSurfaceLabel(surface) {
  const intl = util.intl;
  return intl.string(obj[surface]);
}