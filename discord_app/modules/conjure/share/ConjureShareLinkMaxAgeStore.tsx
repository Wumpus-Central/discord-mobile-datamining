// === Module 12860: ConjureShareLinkMaxAgeStore ===

// Module 12860 (ConjureShareLinkMaxAgeStore)
import initializeDefault from "initialize" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import conjureShareLinkMaxAges from "conjureShareLinkMaxAges" /* 12861 */;

require = fn;
let obj = { maxAgeByProjectId: {} };
const PersistedStore = initializeDefault.PersistedStore;
class ConjureShareLinkMaxAgeStore extends PersistedStore {
}
const prototype = ConjureShareLinkMaxAgeStore.prototype;
prototype["initialize"] = function initialize(arg0) {

};
prototype["getState"] = function getState() {
  return obj;
};
prototype["getMaxAge"] = function getMaxAge(id) {
  let CONJURE_SHARE_LINK_DEFAULT_MAX_AGE = obj.maxAgeByProjectId[id];
  if (null == CONJURE_SHARE_LINK_DEFAULT_MAX_AGE) {
    CONJURE_SHARE_LINK_DEFAULT_MAX_AGE = conjureShareLinkMaxAges.CONJURE_SHARE_LINK_DEFAULT_MAX_AGE;
  } else {
    const CONJURE_SHARE_LINK_MAX_AGES = conjureShareLinkMaxAges.CONJURE_SHARE_LINK_MAX_AGES;
  }
  return CONJURE_SHARE_LINK_DEFAULT_MAX_AGE;
};
ConjureShareLinkMaxAgeStore.displayName = "ConjureShareLinkMaxAgeStore";
ConjureShareLinkMaxAgeStore.persistKey = "ConjureShareLinkMaxAge";
const conjureShareLinkMaxAgeStore = new ConjureShareLinkMaxAgeStore(DispatcherDefault, {
  CONJURE_SHARE_LINK_MAX_AGE_SET: function handleSet(arg0) {
    ({ projectId, maxAge } = arg0);
    let flag = obj.maxAgeByProjectId[projectId] !== maxAge;
    if (flag) {
      obj = { maxAgeByProjectId: null };
      const obj2 = {};
      const merged = Object.assign(obj.maxAgeByProjectId);
      obj2[projectId] = maxAge;
      obj.maxAgeByProjectId = obj2;
      flag = true;
    }
    return flag;
  }
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/share/ConjureShareLinkMaxAgeStore.tsx");

export default conjureShareLinkMaxAgeStore;