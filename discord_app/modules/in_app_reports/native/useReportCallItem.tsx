// === Module 13859: useReportCallItem ===

// Module 13859 (useReportCallItem)
import ReportModals from "ReportModals" /* 8276 */;
import useCanReportCallDefault from "useCanReportCall" /* 13860 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const result = size.fileFinishedImporting("modules/in_app_reports/native/useReportCallItem.tsx");

export default function useReportCallItem(arg0, arg1) {
  _require = arg0;
  importDefault = arg1;
  let tmp2 = null;
  if (useCanReportCallDefault(arg0, arg1)) {
    tmp2 = null;
    if (null != arg0) {
      const obj = { label: null, IconComponent: null, isDestructive: true, onPress: null };
      const intl = require("util").intl;
      obj.label = intl.string(require("util").t.A4O3eO);
      obj.IconComponent = require("FlagIcon").FlagIcon;
      obj.onPress = function onPress() {
        return ReportModals.showReportModalForVoiceCall(closure_0, closure_1);
      };
      tmp2 = obj;
    }
  }
  return tmp2;
};