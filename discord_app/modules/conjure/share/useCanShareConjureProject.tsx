// === Module 19189: useCanShareConjureProject ===

// Module 19189 (useCanShareConjureProject)
import ConjurePublishTypes from "ConjurePublishTypes" /* 10923 */;
import ConjureLastIntegrationStatusStore from "ConjureLastIntegrationStatusStore" /* 7883 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5486 */;
import ConjureLastPublishStatusStore from "ConjureLastPublishStatusStore" /* 7940 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7891 */;

const require = globalThis.__r;

require = fn;
const isProjectOwner = fn(5486).isProjectOwner;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/share/useCanShareConjureProject.tsx");

export default function useCanShareConjureProject(arg0) {
  _require = arg0;
  items = [ConjureProjectStore, ConjureLastIntegrationStatusStore, ConjurePublishStatusStore, ConjureLastPublishStatusStore];
  const items1 = [arg0];
  return require("initialize").useStateFromStoresObject(items, () => {
    const project = ConjureProjectStore.getProject(closure_0);
    let integrationStatus = ConjureProjectStore.getIntegrationStatus(closure_0);
    if (integrationStatus == null) {
      integrationStatus = ConjureLastIntegrationStatusStore.getIntegrationStatus(closure_0);
    }
    const publishStatus = ConjurePublishStatusStore.getPublishStatus(closure_0);
    const fallbackConjurePublishStatus = ConjurePublishTypes.resolveFallbackConjurePublishStatus(publishStatus, ConjureLastPublishStatusStore.getPublishStatus(closure_0), project, integrationStatus);
    let publishState;
    if (fallbackConjurePublishStatus != null) {
      publishState = fallbackConjurePublishStatus.publishState;
    }
    let tmp10 = null != project;
    if (tmp10) {
      tmp10 = isProjectOwner(project);
    }
    if (!(null != project && null != publishState)) {
      const obj2 = { canShare: tmp12 };
      return obj2;
    } else if (tmp10) {
      let isConjureLiveResult = "nothing_built" !== publishState;
    } else {
      isConjureLiveResult = ConjurePublishTypes.isConjureLive(publishState);
      const tmp5Result = ConjurePublishTypes;
    }
  }, items1);
};