// === Module 20785: generated/VerifyPhone ===

// Module 20785 (generated/VerifyPhone)
import shared from "shared" /* 5334 */;
import FastImageDefault from "FastImage" /* 6051 */;
import _mod9349 from "module_9349" /* 9349 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/VerifyPhone.tsx");

export function getVerifyPhoneSource(theme) {
  return _mod9349.getIllustrationSource(theme, {
    dark() {
      return require("module_20786");
    },
    darker() {
      return require("module_20787");
    },
    light() {
      return require("module_20788");
    }
  });
}
export function useVerifyPhoneSource() {
  const obj = shared;
  return _mod9349.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20786");
    },
    darker() {
      return require("module_20787");
    },
    light() {
      return require("module_20788");
    }
  });
}
export function VerifyPhone(arg0) {
  const obj = shared;
  const illustrationSource = _mod9349.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20786");
    },
    darker() {
      return require("module_20787");
    },
    light() {
      return require("module_20788");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_20786");
    },
    darker() {
      return require("module_20787");
    },
    light() {
      return require("module_20788");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}