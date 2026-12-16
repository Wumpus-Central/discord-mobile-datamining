// === Module 20792: EmptyServerSettingsAuditLog ===

// Module 20792 (EmptyServerSettingsAuditLog)
import shared from "shared" /* 5317 */;
import FastImageDefault from "FastImage" /* 6027 */;
import _mod9323 from "module_9323" /* 9323 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/EmptyServerSettingsAuditLog.tsx");

export function getEmptyServerSettingsAuditLogSource(theme) {
  return _mod9323.getIllustrationSource(theme, {
    dark() {
      return require("module_20793");
    },
    darker() {
      return require("module_20794");
    },
    light() {
      return require("module_20795");
    }
  });
}
export function useEmptyServerSettingsAuditLogSource() {
  const obj = shared;
  return _mod9323.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20793");
    },
    darker() {
      return require("module_20794");
    },
    light() {
      return require("module_20795");
    }
  });
}
export function EmptyServerSettingsAuditLog(arg0) {
  const obj = shared;
  const illustrationSource = _mod9323.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20793");
    },
    darker() {
      return require("module_20794");
    },
    light() {
      return require("module_20795");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_20793");
    },
    darker() {
      return require("module_20794");
    },
    light() {
      return require("module_20795");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}