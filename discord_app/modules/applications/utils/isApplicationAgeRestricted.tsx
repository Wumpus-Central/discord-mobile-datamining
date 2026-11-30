// === Module 10086: isApplicationAgeRestricted ===

// Module 10086 (isApplicationAgeRestricted)
import utils from "utils" /* 5673 */;
import ApplicationStore from "ApplicationStore" /* 2166 */;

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