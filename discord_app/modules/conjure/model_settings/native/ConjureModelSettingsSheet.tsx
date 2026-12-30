// discord_app/modules/conjure/model_settings/native/ConjureModelSettingsSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import conjureAgentHiddenMessages from "../../chat/conjureAgentHiddenMessages.tsx";
import conjureModelSettingsConnection from "../conjureModelSettingsConnection.tsx";
import useConjureModelSettingsDraftDefault from "../useConjureModelSettingsDraft.tsx";
import ConjureEffortPickerDefault from "ConjureEffortPicker.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ConjureConnectionStore from "../../connection/ConjureConnectionStore.tsx";
import ConjureModelSettingsStore from "../ConjureModelSettingsStore.tsx";

require = fn;
class ConjureModelSettingsContent {
  constructor(arg0) {
    projectId = global.projectId;
    obj = projectId(closure_2[6]);
    items = [];
    items[0] = closure_7;
    items1 = [];
    items1[0] = projectId;
    stateFromStores = obj.useStateFromStores(
      items,
      () => ConjureModelSettingsStore.getModelSettings(projectId),
      items1,
    );
    tmp2 = null;
    if (null != stateFromStores) {
      tmp3 = jsx;
      tmp4 = ModelSettingsPicker;
      obj1 = { projectId: null, modelSettings: null, tierSettings: null };
      obj1.projectId = projectId;
      obj1.modelSettings = stateFromStores;
      obj1.tierSettings = stateFromStores.tierSettings;
      tmp2 = jsx(ModelSettingsPicker, obj1);
    }
    return tmp2;
  }
}
function ModelSettingsPicker(projectId) {
  projectId = projectId.projectId;
  const modelSettings = projectId.modelSettings;
  items = [ConjureConnectionStore];
  const items1 = [projectId];
  const tmp =
    "open" !== projectId(504).useStateFromStores(items, () => ConjureConnectionStore.getConnState(projectId), items1);
  const items2 = [projectId];
  const callback = noop.useCallback(
    (arg0) => conjureModelSettingsConnection.sendModelSettings(projectId, arg0),
    items2,
  );
  const obj = projectId(504);
  [tmp4, tmp5] = useConjureModelSettingsDraftDefault(projectId.tierSettings, callback);
  const obj2 = { direction: "vertical", spacing: nativeDefault.space.PX_16, children: null };
  const items3 = [
    closure_8(ConjureEffortPickerDefault, {
      settings: tmp4,
      tiers: modelSettings.tiers,
      choices: modelSettings.choices,
      disabled: tmp,
      onChange: tmp5,
    }),
  ];
  const intl = projectId(1114).intl;
  const string = intl.string;
  const tmp8 = _modDef4499;
  if (tmp) {
    let stringResult = string(tmp8.GxpdUR);
  } else {
    stringResult = string(tmp8["/rJzr6"]);
  }
  items3[1] = closure_8(projectId(5926).Text, {
    variant: "body-xs/normal",
    color: "text-muted",
    children: stringResult,
  });
  obj2.children = items3;
  return closure_9(projectId(5925).Stack, obj2);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/model_settings/native/ConjureModelSettingsSheet.tsx");

export default function ConjureModelSettingsSheet(projectId) {
  projectId = projectId.projectId;
  items = [projectId];
  const conjureAgentHiddenMode = projectId(7987).useConjureAgentHiddenMode(projectId);
  const callback = noop.useCallback(
    (arg0) => conjureAgentHiddenMessages.setConjureAgentHiddenMode(projectId, arg0),
    items,
  );
  const obj2 = { header: null, children: null };
  const obj3 = { title: null };
  const intl = projectId(1114).intl;
  obj3.title = intl.string(_modDef4499["3E7Yc0"]);
  obj2.header = closure_8(projectId(7818).BottomSheetTitleHeader, obj3);
  const obj4 = { children: null };
  const obj5 = { direction: "vertical", spacing: nativeDefault.space.PX_16, children: null };
  const items1 = [closure_8(ConjureModelSettingsContent, { projectId })];
  const obj6 = { hasIcons: false, children: null };
  const obj7 = { label: null, subLabel: null, value: null, onValueChange: null };
  const intl2 = projectId(1114).intl;
  obj7.label = intl2.string(_modDef4499["GXR2+3"]);
  const intl3 = projectId(1114).intl;
  obj7.subLabel = intl3.string(_modDef4499["6iSAlk"]);
  obj7.value = conjureAgentHiddenMode;
  obj7.onValueChange = callback;
  obj6.children = closure_8(projectId(7880).TableSwitchRow, obj7);
  items1[1] = closure_8(projectId(7114).TableRowGroup, obj6);
  obj5.children = items1;
  obj4.children = closure_9(projectId(5925).Stack, obj5);
  obj2.children = closure_8(View, obj4);
  return closure_8(projectId(7877).ActionSheet, obj2);
}
export const CONJURE_MODEL_SETTINGS_SHEET_KEY = "ConjureModelSettingsSheet";
export { ConjureModelSettingsContent };
