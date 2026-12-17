// === Module 20821: EmptyServerSettingsAuditLog ===

// Module 20821 (EmptyServerSettingsAuditLog)
import shared from "shared" /* 5322 */;
import FastImageDefault from "FastImage" /* 6042 */;
import _mod9333 from "module_9333" /* 9333 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/EmptyServerSettingsAuditLog.tsx");

export function getEmptyServerSettingsAuditLogSource(theme) {
  return _mod9333.getIllustrationSource(theme, {
    dark() {
      return require("module_20822");
    },
    darker() {
      return require("module_20823");
    },
    light() {
      return require("module_20824");
    }
  });
}
export function useEmptyServerSettingsAuditLogSource() {
  const obj = shared;
  return _mod9333.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20822");
    },
    darker() {
      return require("module_20823");
    },
    light() {
      return require("module_20824");
    }
  });
}
export function EmptyServerSettingsAuditLog(arg0) {
  const obj = shared;
  const illustrationSource = _mod9333.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20822");
    },
    darker() {
      return require("module_20823");
    },
    light() {
      return require("module_20824");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_20822");
    },
    darker() {
      return require("module_20823");
    },
    light() {
      return require("module_20824");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}