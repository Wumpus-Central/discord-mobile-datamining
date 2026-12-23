// discord_app/modules/conjure/share/conjureShareIncludes.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4497 from "../intl/ConjureUntranslated.messages.js";
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import conjurePublishReview from "../publish/conjurePublishReview.tsx";
import size from "../../../../_runtime/metro/00002__.js";

let result = size.fileFinishedImporting("modules/conjure/share/conjureShareIncludes.tsx");

export default function conjureShareIncludes(supported_surfaces, label) {
  supported_surfaces = supported_surfaces.supported_surfaces;
  if (supported_surfaces == null) {
    supported_surfaces = [];
  }
  items = [];
  if (supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL)) {
    const obj = { icon: "app_channel", label, hint: null };
    const intl = util.intl;
    obj.hint = intl.string(_modDef4497.xI4N6Q);
    items.push(obj);
  }
  const result = conjurePublishReview.conjureReviewComponents(supported_surfaces);
  for (const item10033 of result) {
    let obj2 = { icon: null, label: null };
    ({ surface: obj3.icon, label: obj3.label } = item10033);
    let arr2 = items.push(obj2);
    continue;
  }
  return items;
}
