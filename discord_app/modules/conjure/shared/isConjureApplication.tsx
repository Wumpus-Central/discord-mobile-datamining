// === Module 12241: isConjureApplication ===

// Module 12241 (isConjureApplication)
import ApplicationStore from "ApplicationStore" /* 2171 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5421 */;

const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/shared/isConjureApplication.tsx");

export default function isConjureApplication(applicationId) {
  const application = ApplicationStore.getApplication(applicationId);
  let conjureProjectId;
  if (application != null) {
    conjureProjectId = application.conjureProjectId;
  }
  let result = null != conjureProjectId;
  if (!result) {
    result = ConjureProjectStore.isConjureProjectApplication(applicationId);
  }
  return result;
};