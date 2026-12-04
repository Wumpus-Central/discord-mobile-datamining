// === Module 20540: generated/VerifyPhone ===

// Module 20540 (generated/VerifyPhone)
import shared from "shared" /* 5225 */;
import FastImageDefault from "FastImage" /* 5930 */;
import _mod9194 from "module_9194" /* 9194 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/VerifyPhone.tsx");

export function getVerifyPhoneSource(theme) {
  return _mod9194.getIllustrationSource(theme, {
    dark() {
      return require("module_20541");
    },
    darker() {
      return require("module_20542");
    },
    light() {
      return require("module_20543");
    }
  });
}
export function useVerifyPhoneSource() {
  const obj = shared;
  return _mod9194.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20541");
    },
    darker() {
      return require("module_20542");
    },
    light() {
      return require("module_20543");
    }
  });
}
export function VerifyPhone(arg0) {
  const obj = shared;
  const illustrationSource = _mod9194.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20541");
    },
    darker() {
      return require("module_20542");
    },
    light() {
      return require("module_20543");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_20541");
    },
    darker() {
      return require("module_20542");
    },
    light() {
      return require("module_20543");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}