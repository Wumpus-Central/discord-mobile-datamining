// === Module 10827: ConjurePreviewMode ===

// Module 10827 (ConjurePreviewMode)
import util from "util" /* 1113 */;
import _modDef4379 from "module_4379" /* 4379 */;

require = fn;
const obj = {};
obj[fn(5434).EmbeddedSurfaceType.APP_CHANNEL] = _modDef4379.xI4N6Q;
obj[fn(5434).EmbeddedSurfaceType.VOICE_CHANNEL] = _modDef4379.oWMDh6;
obj[fn(5434).EmbeddedSurfaceType.MAIN] = _modDef4379["0ICBnS"];
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/ConjurePreviewMode.tsx");

export const CONJURE_PREVIEW_MODE_ORDER = ["frame", "widget", "overlay", "bot"];
export function getPreviewFrameSurfaceLabel(surface) {
  const intl = util.intl;
  return intl.string(obj[surface]);
}