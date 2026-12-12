// discord_app/modules/devtools/native/components/DevToolsLazy.tsx
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import asyncRequireImpl from "../../../../../_runtime/02125_asyncRequireImpl.js";
import NativeUserDefaultsModuleDefault from "../../../../../discord_common/js/packages/rtn-codegen/js/NativeUserDefaultsModule.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import DeveloperExperimentStore from "../../../../stores/DeveloperExperimentStore.tsx";
import DevToolsSettingsStore from "../../DevToolsSettingsStore.tsx";

require = fn;
const jsx = fn(21).jsx;
let items = [
  {
    input: "o",
    modifierFlags: fn(5757).KeyModifierFlags.keyModifierControl,
    eventName: "keyCommandShowDevTools",
    discoverabilityTitle: "Open DevTools Panel",
    onKeyCommand() {
      asyncRequireImpl(16559, dependencyMap.paths).then((navigateToDevTools) => {
        navigateToDevTools.navigateToDevTools();
      });
      return true;
    },
  },
];
const size = fn(2);
let result = size.fileFinishedImporting("modules/devtools/native/components/DevToolsLazy.tsx");

export default function DevToolsLazy() {
  items = [DeveloperExperimentStore];
  stateFromStores = stateFromStores(504).useStateFromStores(items, () => isDeveloper.isDeveloper);
  let obj = stateFromStores(504);
  const tmp = stateFromStores;
  const items1 = [DevToolsSettingsStore];
  const stateFromStores1 = stateFromStores(504).useStateFromStores(items1, () => showDevWidget.showDevWidget);
  const effect = noop.useEffect(() => {
    if (obj.isIOS()) {
      DeveloperExperimentStore.addChangeListener(() => {
        const obj = NativeUserDefaultsModuleDefault;
        if (obj != null) {
          const result = obj.setIsDiscordDeveloper(stateFromStores);
        }
      });
    }
    obj = PlatformUtils;
  });
  const obj2 = stateFromStores(504);
  const keyCommands = stateFromStores(5757).useKeyCommands(stateFromStores ? items : []);
  if (stateFromStores) {
    if (stateFromStores1) {
      return jsx(tmp(18213).default, {});
    }
  }
  return null;
}
