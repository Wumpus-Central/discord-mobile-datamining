// === Module 10967: ConjurePreviewMode ===

// Module 10967 (ConjurePreviewMode)
import util from "util" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;

require = fn;
const obj = {};
obj[fn(5482).EmbeddedSurfaceType.APP_CHANNEL] = _modDef4434.xI4N6Q;
obj[fn(5482).EmbeddedSurfaceType.VOICE_CHANNEL] = _modDef4434.oWMDh6;
obj[fn(5482).EmbeddedSurfaceType.MAIN] = _modDef4434["0ICBnS"];
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/ConjurePreviewMode.tsx");

export const CONJURE_PREVIEW_MODE_ORDER = ["frame", "widget", "overlay", "bot"];
export function getPreviewFrameSurfaceLabel(surface) {
  const intl = util.intl;
  return intl.string(obj[surface]);
}