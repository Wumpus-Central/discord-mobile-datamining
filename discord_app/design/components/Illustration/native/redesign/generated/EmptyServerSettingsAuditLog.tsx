// === Module 20867: EmptyServerSettingsAuditLog ===

// Module 20867 (EmptyServerSettingsAuditLog)
import shared from "shared" /* 5334 */;
import FastImageDefault from "FastImage" /* 6051 */;
import _mod9349 from "module_9349" /* 9349 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/EmptyServerSettingsAuditLog.tsx");

export function getEmptyServerSettingsAuditLogSource(theme) {
  return _mod9349.getIllustrationSource(theme, {
    dark() {
      return require("module_20868");
    },
    darker() {
      return require("module_20869");
    },
    light() {
      return require("module_20870");
    }
  });
}
export function useEmptyServerSettingsAuditLogSource() {
  const obj = shared;
  return _mod9349.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20868");
    },
    darker() {
      return require("module_20869");
    },
    light() {
      return require("module_20870");
    }
  });
}
export function EmptyServerSettingsAuditLog(arg0) {
  const obj = shared;
  const illustrationSource = _mod9349.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20868");
    },
    darker() {
      return require("module_20869");
    },
    light() {
      return require("module_20870");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_20868");
    },
    darker() {
      return require("module_20869");
    },
    light() {
      return require("module_20870");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}