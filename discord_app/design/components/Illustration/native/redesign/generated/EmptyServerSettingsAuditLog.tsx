// === Module 20767: EmptyServerSettingsAuditLog ===

// Module 20767 (EmptyServerSettingsAuditLog)
import shared from "shared" /* 5314 */;
import FastImageDefault from "FastImage" /* 6022 */;
import _mod9315 from "module_9315" /* 9315 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/EmptyServerSettingsAuditLog.tsx");

export function getEmptyServerSettingsAuditLogSource(theme) {
  return _mod9315.getIllustrationSource(theme, {
    dark() {
      return require("module_20768");
    },
    darker() {
      return require("module_20769");
    },
    light() {
      return require("module_20770");
    }
  });
}
export function useEmptyServerSettingsAuditLogSource() {
  const obj = shared;
  return _mod9315.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20768");
    },
    darker() {
      return require("module_20769");
    },
    light() {
      return require("module_20770");
    }
  });
}
export function EmptyServerSettingsAuditLog(arg0) {
  const obj = shared;
  const illustrationSource = _mod9315.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20768");
    },
    darker() {
      return require("module_20769");
    },
    light() {
      return require("module_20770");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_20768");
    },
    darker() {
      return require("module_20769");
    },
    light() {
      return require("module_20770");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}