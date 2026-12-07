// === Module 10766: ConjurePreviewMode ===

// Module 10766 (ConjurePreviewMode)
import util from "util" /* 1113 */;
import _modDef4338 from "module_4338" /* 4338 */;

require = fn;
const obj = {};
obj[fn(5383).EmbeddedSurfaceType.APP_CHANNEL] = _modDef4338.xI4N6Q;
obj[fn(5383).EmbeddedSurfaceType.VOICE_CHANNEL] = _modDef4338.oWMDh6;
obj[fn(5383).EmbeddedSurfaceType.MAIN] = _modDef4338["0ICBnS"];
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/ConjurePreviewMode.tsx");

export const CONJURE_PREVIEW_MODE_ORDER = ["frame", "widget", "overlay", "bot"];
export function getPreviewFrameSurfaceLabel(surface) {
  const intl = util.intl;
  return intl.string(obj[surface]);
}