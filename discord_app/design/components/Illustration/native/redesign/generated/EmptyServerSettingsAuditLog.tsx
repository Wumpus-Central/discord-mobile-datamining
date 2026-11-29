// === Module 20000: EmptyServerSettingsAuditLog ===

// Module 20000 (EmptyServerSettingsAuditLog)
import shared from "shared" /* 5050 */;
import FastImageDefault from "FastImage" /* 5730 */;
import _mod8567 from "module_8567" /* 8567 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/EmptyServerSettingsAuditLog.tsx");

export function getEmptyServerSettingsAuditLogSource(theme) {
  return _mod8567.getIllustrationSource(theme, {
    dark() {
      return require("module_20001");
    },
    darker() {
      return require("module_20002");
    },
    light() {
      return require("module_20003");
    }
  });
}
export function useEmptyServerSettingsAuditLogSource() {
  const obj = shared;
  return _mod8567.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20001");
    },
    darker() {
      return require("module_20002");
    },
    light() {
      return require("module_20003");
    }
  });
}
export function EmptyServerSettingsAuditLog(arg0) {
  const obj = shared;
  const illustrationSource = _mod8567.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20001");
    },
    darker() {
      return require("module_20002");
    },
    light() {
      return require("module_20003");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_20001");
    },
    darker() {
      return require("module_20002");
    },
    light() {
      return require("module_20003");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}