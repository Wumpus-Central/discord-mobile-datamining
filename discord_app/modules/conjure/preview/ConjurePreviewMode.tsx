// === Module 10957: ConjurePreviewMode ===

// Module 10957 (ConjurePreviewMode)
import util from "util" /* 1114 */;
import _modDef4454 from "module_4454" /* 4454 */;

require = fn;
const obj = {};
obj[fn(5508).EmbeddedSurfaceType.APP_CHANNEL] = _modDef4454.xI4N6Q;
obj[fn(5508).EmbeddedSurfaceType.VOICE_CHANNEL] = _modDef4454.oWMDh6;
obj[fn(5508).EmbeddedSurfaceType.MAIN] = _modDef4454["0ICBnS"];
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/ConjurePreviewMode.tsx");

export const CONJURE_PREVIEW_MODE_ORDER = ["frame", "widget", "overlay", "bot"];
export function getPreviewFrameSurfaceLabel(surface) {
  const intl = util.intl;
  return intl.string(obj[surface]);
}