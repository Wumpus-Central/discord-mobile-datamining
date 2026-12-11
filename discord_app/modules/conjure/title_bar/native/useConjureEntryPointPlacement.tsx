// === Module 9722: useConjureEntryPointPlacement ===

// Module 9722 (useConjureEntryPointPlacement)
import ConjureMobileExperimentDefault from "ConjureMobileExperiment" /* 9724 */;
import ConjureYouBarPinStore from "ConjureYouBarPinStore" /* 9723 */;

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/title_bar/native/useConjureEntryPointPlacement.tsx");

export default function useConjureEntryPointPlacement(ConjureAppProfileActions) {
  _require = ConjureAppProfileActions;
  const hasConjureGuild = require("ConjureGuildExperiment").useHasConjureGuild(ConjureAppProfileActions);
  const obj = require("ConjureGuildExperiment");
  items = [require("ApexExperiment").ApexExperimentStore];
  const items1 = [hasConjureGuild, ConjureAppProfileActions];
  const stateFromStores = require("initialize").useStateFromStores(items, () => {
    if (hasConjureGuild) {
      const obj2 = { location: _location };
      const config = ConjureMobileExperimentDefault.getConfig(obj2);
      let entryPoint = null;
      if (config.enabled) {
        entryPoint = config.entryPoint;
      }
      return entryPoint;
    } else {
      return null;
    }
  }, items1);
  require("initialize");
  [][0] = ConjureYouBarPinStore;
  if (null == stateFromStores) {
    return null;
  } else {
    let str3 = "you_bar";
    if ("profile" === stateFromStores) {
      str3 = "you_bar";
      if (!tmp4) {
        str3 = "you_screen";
      }
    }
    const obj3 = { placement: str3, canPin: "profile" === stateFromStores };
    return obj3;
  }
  let obj2 = require("initialize");
};