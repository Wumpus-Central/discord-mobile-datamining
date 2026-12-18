// === Module 10975: ConjurePreviewMode ===

// Module 10975 (ConjurePreviewMode)
import util from "util" /* 1114 */;
import _modDef4462 from "module_4462" /* 4462 */;

require = fn;
const obj = {};
obj[fn(5510).EmbeddedSurfaceType.APP_CHANNEL] = _modDef4462.xI4N6Q;
obj[fn(5510).EmbeddedSurfaceType.VOICE_CHANNEL] = _modDef4462.oWMDh6;
obj[fn(5510).EmbeddedSurfaceType.MAIN] = _modDef4462["0ICBnS"];
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/ConjurePreviewMode.tsx");

export const CONJURE_PREVIEW_MODE_ORDER = ["frame", "widget", "overlay", "bot"];
export function getPreviewFrameSurfaceLabel(surface) {
  const intl = util.intl;
  return intl.string(obj[surface]);
}