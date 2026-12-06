// === Module 20311: generated/VerifyPhone ===

// Module 20311 (generated/VerifyPhone)
import shared from "shared" /* 5193 */;
import FastImageDefault from "FastImage" /* 5903 */;
import _mod9167 from "module_9167" /* 9167 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/VerifyPhone.tsx");

export function getVerifyPhoneSource(theme) {
  return _mod9167.getIllustrationSource(theme, {
    dark() {
      return require("module_20312");
    },
    darker() {
      return require("module_20313");
    },
    light() {
      return require("module_20314");
    }
  });
}
export function useVerifyPhoneSource() {
  const obj = shared;
  return _mod9167.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20312");
    },
    darker() {
      return require("module_20313");
    },
    light() {
      return require("module_20314");
    }
  });
}
export function VerifyPhone(arg0) {
  const obj = shared;
  const illustrationSource = _mod9167.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20312");
    },
    darker() {
      return require("module_20313");
    },
    light() {
      return require("module_20314");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_20312");
    },
    darker() {
      return require("module_20313");
    },
    light() {
      return require("module_20314");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}