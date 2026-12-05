// === Module 11139: isApplicationAgeRestricted ===

// Module 11139 (isApplicationAgeRestricted)
import utils from "utils" /* 6779 */;
import ApplicationStore from "ApplicationStore" /* 2170 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/applications/utils/isApplicationAgeRestricted.tsx");

export default function isApplicationAgeRestricted(arg0) {
  const application = ApplicationStore.getApplication(arg0);
  let prop;
  if (application != null) {
    prop = application.contentClassification;
  }
  return utils.isAgeRestrictedContentClassification(prop);
};