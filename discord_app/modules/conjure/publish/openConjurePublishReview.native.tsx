// === Module 19426: openConjurePublishReview ===

// Module 19426 (openConjurePublishReview)
import conjurePublishReview from "conjurePublishReview" /* 12731 */;
import showConjurePublishSheetDefault from "showConjurePublishSheet" /* 19427 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5453 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7897 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/openConjurePublishReview.native.tsx");

export function openConjurePublishReview(projectId) {
  ({ publishOptions, entryPoint } = projectId);
  const project = ConjureProjectStore.getProject(projectId.projectId);
  const openAddToServer = publishOptions.platform.openAddToServer;
  if (null != openAddToServer) {
    let install_scope;
    if (project != null) {
      install_scope = project.install_scope;
    }
    if ("guild" === install_scope) {
      if ("first_publish" === obj.conjurePublishReviewReason(project, tmp2, null)) {
        openAddToServer(entryPoint);
      }
      obj = conjurePublishReview;
    }
  }
  showConjurePublishSheetDefault(projectId);
}
export function openConjurePublishChanges(arg0) {
  return showConjurePublishSheetDefault(arg0, "changes");
}