// === Module 20483: FramePanelUI ===

// Module 20483 (FramePanelUI)
import ActivityPanelUI from "ActivityPanelUI" /* 20460 */;
import FramePanelStateContextDefault from "FramePanelStateContext" /* 20482 */;
import FramePanelSystemUIManagerDefault from "FramePanelSystemUIManager" /* 20488 */;
import noop from "module_19" /* 19 */;

require = fn;
function renderActivityOrPIP(key, arg1, transitionState, transitionCleanUp) {
  if ("pip" === arg1) {
    let tmp4 = 20484;
  } else {
    tmp4 = 20485;
  }
  return jsx(importDefault(tmp4), { transitionState, transitionCleanUp }, key);
}
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/frames/panel/native/FramePanelUI.tsx");

export default function FramePanelUI() {
  const renderActivityPanelSystemUIManager = noop.useCallback(() => jsx(FramePanelSystemUIManagerDefault, {}), []);
  items = [renderActivityPanelSystemUIManager];
  return noop.useMemo(() => jsx(ActivityPanelUI.BaseActivityPanelUI, { renderActivityOrPIP, context: FramePanelStateContextDefault, renderActivityPanelSystemUIManager }), items);
};