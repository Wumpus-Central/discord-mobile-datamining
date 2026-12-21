// === Module 12730: conjureShareIncludes ===

// Module 12730 (conjureShareIncludes)
import util from "util" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5454 */;
import conjurePublishReview from "conjurePublishReview" /* 12731 */;
import size from "module_2" /* 2 */;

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
    obj.hint = intl.string(_modDef4434.xI4N6Q);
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
};