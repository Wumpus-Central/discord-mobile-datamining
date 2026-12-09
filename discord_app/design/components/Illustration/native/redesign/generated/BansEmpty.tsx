// === Module 20677: BansEmpty ===

// Module 20677 (BansEmpty)
import shared from "shared" /* 5211 */;
import FastImageDefault from "FastImage" /* 5921 */;
import _mod9192 from "module_9192" /* 9192 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/BansEmpty.tsx");

export function getBansEmptySource(theme) {
  return _mod9192.getIllustrationSource(theme, {
    dark() {
      return require("module_20678");
    },
    darker() {
      return require("module_20679");
    },
    light() {
      return require("module_20680");
    }
  });
}
export function useBansEmptySource() {
  const obj = shared;
  return _mod9192.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20678");
    },
    darker() {
      return require("module_20679");
    },
    light() {
      return require("module_20680");
    }
  });
}
export function BansEmpty(arg0) {
  const obj = shared;
  const illustrationSource = _mod9192.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20678");
    },
    darker() {
      return require("module_20679");
    },
    light() {
      return require("module_20680");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_20678");
    },
    darker() {
      return require("module_20679");
    },
    light() {
      return require("module_20680");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}