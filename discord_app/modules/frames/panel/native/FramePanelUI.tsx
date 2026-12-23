// === Module 20438: FramePanelUI ===

// Module 20438 (FramePanelUI)
import ActivityPanelUI from "ActivityPanelUI" /* 20415 */;
import FramePanelStateContextDefault from "FramePanelStateContext" /* 20437 */;
import FramePanelSystemUIManagerDefault from "FramePanelSystemUIManager" /* 20443 */;
import noop from "module_19" /* 19 */;

require = fn;
function renderActivityOrPIP(key, arg1, transitionState, transitionCleanUp) {
  if ("pip" === arg1) {
    let tmp4 = 20439;
  } else {
    tmp4 = 20440;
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