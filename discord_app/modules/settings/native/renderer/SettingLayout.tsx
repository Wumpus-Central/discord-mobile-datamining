// === Module 17196: SettingLayout ===

// Module 17196 (SettingLayout)
import SettingListRenderer from "SettingListRenderer" /* 17197 */;
import SettingSegmentedControlRendererDefault from "SettingSegmentedControlRenderer" /* 17211 */;
import noop from "module_19" /* 19 */;

require = fn;
const NodeType = fn(12314).NodeType;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/settings/native/renderer/SettingLayout.tsx");

export default noop.memo(function SettingLayout(node) {
  node = node.node;
  const type = node.type;
  if (NodeType.LIST === type) {
    const obj2 = { node };
    return jsx(SettingListRenderer.SettingsList, { node });
  } else if (tmp.SEGMENTED_CONTROL === type) {
    const obj = { node };
    return jsx(SettingSegmentedControlRendererDefault, { node });
  }
});