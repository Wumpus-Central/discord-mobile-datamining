// === Module 20010: FramePanelUI ===

// Module 20010 (FramePanelUI)
import ActivityPanelUI from "ActivityPanelUI" /* 19987 */;
import FramePanelStateContextDefault from "FramePanelStateContext" /* 20009 */;
import FramePanelSystemUIManagerDefault from "FramePanelSystemUIManager" /* 20015 */;
import noop from "module_19" /* 19 */;

require = fn;
function renderActivityOrPIP(key, arg1, transitionState, transitionCleanUp) {
  if ("pip" === arg1) {
    let tmp4 = 20011;
  } else {
    tmp4 = 20012;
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