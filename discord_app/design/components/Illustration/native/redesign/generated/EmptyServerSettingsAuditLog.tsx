// === Module 21050: EmptyServerSettingsAuditLog ===

// Module 21050 (EmptyServerSettingsAuditLog)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6122 */;
import _mod9442 from "module_9442" /* 9442 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/EmptyServerSettingsAuditLog.tsx");

export function getEmptyServerSettingsAuditLogSource(theme) {
  return _mod9442.getIllustrationSource(theme, {
    dark() {
      return require("module_21051");
    },
    darker() {
      return require("module_21052");
    },
    light() {
      return require("module_21053");
    }
  });
}
export function useEmptyServerSettingsAuditLogSource() {
  const obj = shared;
  return _mod9442.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_21051");
    },
    darker() {
      return require("module_21052");
    },
    light() {
      return require("module_21053");
    }
  });
}
export function EmptyServerSettingsAuditLog(arg0) {
  const obj = shared;
  const illustrationSource = _mod9442.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_21051");
    },
    darker() {
      return require("module_21052");
    },
    light() {
      return require("module_21053");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_21051");
    },
    darker() {
      return require("module_21052");
    },
    light() {
      return require("module_21053");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}