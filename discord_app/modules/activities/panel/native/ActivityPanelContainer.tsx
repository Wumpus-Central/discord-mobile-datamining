// === Module 20058: ActivityPanelContainer ===

// Module 20058 (ActivityPanelContainer)
import ActivityPanelControllerDefault from "ActivityPanelController" /* 20060 */;
import ActivityPanelUIDefault from "ActivityPanelUI" /* 20065 */;
import noop from "module_19" /* 19 */;

const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/activities/panel/native/ActivityPanelContainer.tsx");

export default noop.memo(function ActivityPanelContainer() {
  let tmp2 = null;
  if (obj.useIsConnectedToActivityInText()) {
    const obj2 = { children: jsx(ActivityPanelUIDefault, {}) };
    tmp2 = jsx(ActivityPanelControllerDefault, { children: jsx(ActivityPanelUIDefault, {}) });
  }
  return tmp2;
});