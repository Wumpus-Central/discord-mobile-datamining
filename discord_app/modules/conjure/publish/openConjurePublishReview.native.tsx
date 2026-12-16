// === Module 19346: openConjurePublishReview ===

// Module 19346 (openConjurePublishReview)
import showConjurePublishSheetDefault from "showConjurePublishSheet" /* 19347 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/publish/openConjurePublishReview.native.tsx");

export function openConjurePublishReview(arg0) {
  showConjurePublishSheetDefault(arg0);
}
export function openConjurePublishChanges() {
  return Promise.resolve("not_listed");
}