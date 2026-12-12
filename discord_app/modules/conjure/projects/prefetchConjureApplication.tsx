// discord_app/modules/conjure/projects/prefetchConjureApplication.tsx
import ApplicationActionCreatorsDefault from "../../applications/ApplicationActionCreators.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import ApplicationStore from "../../applications/ApplicationStore.tsx";

function fetchBatch() {
  const self = this;
  const apply = closure_7.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_7 = async function _fetchBatch(arg0) {
  closure_2 = tmp3;
  closure_129_0 = closure_0;
  await ApplicationActionCreatorsDefault.fetchApplications(closure_0, false);
  if (1 === tmp7) {
    c3 = 0;
    closure_130_0(closure_130_1[3]).dispatch({
      type: "APPLICATIONS_FETCH_FAIL",
      applicationIds: closure_129_0,
      isTransient: true,
    });
    c5 = 3;
    closure_130_0(closure_130_1[3]);
  } else if (arg0 === 1) {
    c5 = 3;
    throw value;
  } else if (arg0 !== 2) {
    c3 = 0;
  }
  return value;
};
function shouldFetch(application_id) {
  const isHydratedResult = ApplicationStore.isHydrated(application_id);
  let tmp2 = !isHydratedResult;
  if (!isHydratedResult) {
    tmp2 = !ApplicationStore.isFetchingApplication(application_id);
  }
  if (tmp2) {
    tmp2 = !ApplicationStore.didFetchingApplicationFail(application_id);
  }
  return tmp2;
}
function flush() {
  let length;
  let sum;
  closure_5 = null;
  items = [...set];
  let num = 0;
  const found = items.filter(shouldFetch);
  set.clear();
  if (0 < found.length) {
    do {
      sum = num + 50;
      let tmp4 = fetchBatch(found.slice(num, sum));
      num = sum;
      length = found.length;
    } while (sum < length);
  }
}
const set = new Set();
let closure_5 = null;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/projects/prefetchConjureApplication.tsx");

export default function prefetchConjureApplication(application_id) {
  let tmp = null != application_id;
  if (tmp) {
    const isHydratedResult = ApplicationStore.isHydrated(application_id);
    let tmp3 = !isHydratedResult;
    if (!isHydratedResult) {
      tmp3 = !ApplicationStore.isFetchingApplication(application_id);
    }
    if (tmp3) {
      tmp3 = !ApplicationStore.didFetchingApplicationFail(application_id);
    }
    tmp = tmp3;
  }
  if (tmp) {
    set.add(application_id);
    if (timeout == null) {
      const _setTimeout = setTimeout;
      timeout = setTimeout(flush, 0);
    }
  }
}
