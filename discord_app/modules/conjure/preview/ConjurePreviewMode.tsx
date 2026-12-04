// discord_app/modules/conjure/preview/ConjurePreviewMode.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4370 from "../intl/ConjureUntranslated.messages.js";

require = fn;
const obj = {};
obj[fn(5415).EmbeddedSurfaceType.APP_CHANNEL] = _modDef4370.xI4N6Q;
obj[fn(5415).EmbeddedSurfaceType.VOICE_CHANNEL] = _modDef4370.oWMDh6;
obj[fn(5415).EmbeddedSurfaceType.MAIN] = _modDef4370["0ICBnS"];
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/ConjurePreviewMode.tsx");

export const CONJURE_PREVIEW_MODE_ORDER = ["frame", "widget", "overlay", "bot"];
export function getPreviewFrameSurfaceLabel(surface) {
  const intl = util.intl;
  return intl.string(obj[surface]);
}
