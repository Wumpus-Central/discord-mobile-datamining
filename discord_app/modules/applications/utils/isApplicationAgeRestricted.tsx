// === Module 11088: isApplicationAgeRestricted ===

// Module 11088 (isApplicationAgeRestricted)
import utils from "utils" /* 6804 */;
import ApplicationStore from "ApplicationStore" /* 2169 */;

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