// === Module 11470: ConjurePreviewMode ===

// Module 11470 (ConjurePreviewMode)
import util from "util" /* 1112 */;
import _modDef4246 from "module_4246" /* 4246 */;

require = fn;
const obj = {};
obj[fn(5688).EmbeddedSurfaceType.APP_CHANNEL] = _modDef4246.xI4N6Q;
obj[fn(5688).EmbeddedSurfaceType.VOICE_CHANNEL] = _modDef4246.oWMDh6;
obj[fn(5688).EmbeddedSurfaceType.MAIN] = _modDef4246["0ICBnS"];
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/ConjurePreviewMode.tsx");

export const CONJURE_PREVIEW_MODE_ORDER = ["frame", "widget", "overlay", "bot"];
export function getPreviewFrameSurfaceLabel(surface) {
  const intl = util.intl;
  return intl.string(obj[surface]);
}