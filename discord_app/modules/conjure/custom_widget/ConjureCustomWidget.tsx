// === Module 16541: ConjureCustomWidget ===

// Module 16541 (ConjureCustomWidget)
import ConjureUtils from "ConjureUtils" /* 7906 */;
import GuildStore from "GuildStore" /* 5262 */;

const require = globalThis.__r;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/custom_widget/ConjureCustomWidget.tsx");

export function useCanConjureCustomWidget(ConjureCustomWidgetAddOption, arg1) {
  _require = ConjureCustomWidgetAddOption;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = true;
  }
  items = [GuildStore, require("ApexExperiment").ApexExperimentStore];
  const items1 = [ConjureCustomWidgetAddOption, flag];
  return require("initialize").useStateFromStores(items, () => {
    let result = flag;
    if (flag) {
      result = ConjureUtils.hasEligibleConjureGuild(GuildStore.getGuildsArray(), closure_0);
    }
    return result;
  }, items1);
}