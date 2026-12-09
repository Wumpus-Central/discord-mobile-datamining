// === Module 10790: ConjurePreviewMode ===

// Module 10790 (ConjurePreviewMode)
import util from "util" /* 1113 */;
import _modDef4345 from "module_4345" /* 4345 */;

require = fn;
const obj = {};
obj[fn(5400).EmbeddedSurfaceType.APP_CHANNEL] = _modDef4345.xI4N6Q;
obj[fn(5400).EmbeddedSurfaceType.VOICE_CHANNEL] = _modDef4345.oWMDh6;
obj[fn(5400).EmbeddedSurfaceType.MAIN] = _modDef4345["0ICBnS"];
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/ConjurePreviewMode.tsx");

export const CONJURE_PREVIEW_MODE_ORDER = ["frame", "widget", "overlay", "bot"];
export function getPreviewFrameSurfaceLabel(surface) {
  const intl = util.intl;
  return intl.string(obj[surface]);
}