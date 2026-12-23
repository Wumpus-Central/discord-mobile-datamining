// === Module 13618: CommandDetailsOverflowMenu ===

// Module 13618 (CommandDetailsOverflowMenu)
import ToastUtils from "ToastUtils" /* 6113 */;
import ClipboardUtils from "ClipboardUtils" /* 7866 */;
import _modDef8086 from "module_8086" /* 8086 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/app_launcher/native/screens/command_view/CommandDetailsOverflowMenu.tsx");

export default function CommandDetailsOverflowMenu(commandId) {
  commandId = commandId.commandId;
  const DeveloperMode = commandId(5224).DeveloperMode;
  if (null != commandId) {
    if (DeveloperMode.useSetting()) {
      let obj = { label: null, action: null, IconComponent: null };
      let intl = tmp(1114).intl;
      obj.label = intl.string(tmp(1114).t.oJ1Muw);
      obj.action = function action() {
        ClipboardUtils.copy(commandId);
        ToastUtils.presentIdCopied();
      };
      obj.IconComponent = tmp(11905).IdIcon;
      items = [obj];
      const obj2 = {
        items,
        children(ref) {
              const merged = Object.assign(ref, Object.assign({ ref: 0 }));
              const obj = { ref: ref.ref, size: "sm", variant: "secondary-overlay", icon: _modDef8086 };
              const merged1 = Object.assign(merged);
              const intl = commandId(1114).intl;
              obj.accessibilityLabel = intl.string(commandId(1114).t.PdRCRg);
              obj.maxFontSizeMultiplier = 1.5;
              return jsx(commandId(8271).IconButton, { ref: ref.ref, size: "sm", variant: "secondary-overlay", icon: _modDef8086 });
            }
      };
      return jsx(tmp(10245).ContextMenu, {
        items,
        children(ref) {
              const merged = Object.assign(ref, Object.assign({ ref: 0 }));
              const obj = { ref: ref.ref, size: "sm", variant: "secondary-overlay", icon: _modDef8086 };
              const merged1 = Object.assign(merged);
              const intl = commandId(1114).intl;
              obj.accessibilityLabel = intl.string(commandId(1114).t.PdRCRg);
              obj.maxFontSizeMultiplier = 1.5;
              return jsx(commandId(8271).IconButton, { ref: ref.ref, size: "sm", variant: "secondary-overlay", icon: _modDef8086 });
            }
      });
    }
  }
  return null;
};