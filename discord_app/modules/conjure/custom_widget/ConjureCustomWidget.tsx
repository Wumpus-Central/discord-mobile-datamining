// discord_app/modules/conjure/custom_widget/ConjureCustomWidget.tsx
import ConjureUtils from "../shared/ConjureUtils.tsx";
import conjureLinkEmbeds from "../chat/conjureLinkEmbeds.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/custom_widget/ConjureCustomWidget.tsx");

export const CONJURE_CUSTOM_WIDGET_PROMPT_MAX_LENGTH = 2000;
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
export function composeConjureCustomWidgetPrompt(arr) {
  items = ["Build a profile widget for my Discord profile."];
  const arraySpreadResult = HermesBuiltin.arraySpread(
    conjureLinkEmbeds.conjureLinkUrls(arr).length > 0
      ? ["Read the data from the public source below \u2014 it must be reachable without a login."]
      : [],
    1,
  );
  items[arraySpreadResult] =
    "Recommend which fields the widget should show and ask me to confirm or edit them before you build.";
  const sum = arraySpreadResult + 1;
  items[sum] = "";
  items[sum + 1] = arr;
  return items.join("\n");
}
