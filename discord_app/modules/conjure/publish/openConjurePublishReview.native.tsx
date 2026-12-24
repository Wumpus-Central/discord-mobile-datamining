// discord_app/modules/conjure/publish/openConjurePublishReview.native.tsx
import conjurePublishReview from "conjurePublishReview.tsx";
import showConjurePublishSheetDefault from "native/showConjurePublishSheet.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePublishStatusStore from "ConjurePublishStatusStore.tsx";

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
export function openConjurePublishChanges(result) {
  return showConjurePublishSheetDefault(result, "changes");
}
