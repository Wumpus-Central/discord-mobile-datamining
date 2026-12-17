// === Module 19448: conjureRemixSettingsRequest ===

// Module 19448 (conjureRemixSettingsRequest)
import util from "util" /* 1114 */;
import _modDef4454 from "module_4454" /* 4454 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/remix/conjureRemixSettingsRequest.tsx");

export function conjureRemixSettingsRequest(projectEvent) {
  let type;
  if (projectEvent != null) {
    type = projectEvent.type;
  }
  let settings_keys;
  if ("remixed" === type) {
    settings_keys = projectEvent.settings_keys;
  }
  let tmp3 = null;
  if (null != settings_keys) {
    tmp3 = null;
    if (0 !== settings_keys.length) {
      const obj = { keys: settings_keys, note: null };
      const intl = util.intl;
      obj.note = intl.string(_modDef4454.F2yVHg);
      tmp3 = obj;
    }
  }
  return tmp3;
}