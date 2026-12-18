// === Module 20351: FramePanelUI ===

// Module 20351 (FramePanelUI)
import ActivityPanelUI from "ActivityPanelUI" /* 20328 */;
import FramePanelStateContextDefault from "FramePanelStateContext" /* 20350 */;
import FramePanelSystemUIManagerDefault from "FramePanelSystemUIManager" /* 20356 */;
import noop from "module_19" /* 19 */;

require = fn;
function renderActivityOrPIP(key, arg1, transitionState, transitionCleanUp) {
  if ("pip" === arg1) {
    let tmp4 = 20352;
  } else {
    tmp4 = 20353;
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