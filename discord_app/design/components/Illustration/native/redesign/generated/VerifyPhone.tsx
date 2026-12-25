// === Module 20887: generated/VerifyPhone ===

// Module 20887 (generated/VerifyPhone)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6121 */;
import _mod9440 from "module_9440" /* 9440 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/VerifyPhone.tsx");

export function getVerifyPhoneSource(theme) {
  return _mod9440.getIllustrationSource(theme, {
    dark() {
      return require("module_20888");
    },
    darker() {
      return require("module_20889");
    },
    light() {
      return require("module_20890");
    }
  });
}
export function useVerifyPhoneSource() {
  const obj = shared;
  return _mod9440.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20888");
    },
    darker() {
      return require("module_20889");
    },
    light() {
      return require("module_20890");
    }
  });
}
export function VerifyPhone(arg0) {
  const obj = shared;
  const illustrationSource = _mod9440.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20888");
    },
    darker() {
      return require("module_20889");
    },
    light() {
      return require("module_20890");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_20888");
    },
    darker() {
      return require("module_20889");
    },
    light() {
      return require("module_20890");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}