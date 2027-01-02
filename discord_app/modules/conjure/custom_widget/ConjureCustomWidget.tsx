// discord_app/modules/conjure/custom_widget/ConjureCustomWidget.tsx
import ConjureUtils from "../shared/ConjureUtils.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";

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
  return require("initialize").useStateFromStores(
    items,
    () => {
      let result = flag;
      if (flag) {
        result = ConjureUtils.hasEligibleConjureGuild(GuildStore.getGuildsArray(), closure_0);
      }
      return result;
    },
    items1,
  );
}
