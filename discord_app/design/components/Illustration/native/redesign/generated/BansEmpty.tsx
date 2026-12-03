// === Module 20712: BansEmpty ===

// Module 20712 (BansEmpty)
import shared from "shared" /* 5161 */;
import FastImageDefault from "FastImage" /* 5866 */;
import _mod9131 from "module_9131" /* 9131 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/BansEmpty.tsx");

export function getBansEmptySource(theme) {
  return _mod9131.getIllustrationSource(theme, {
    dark() {
      return require("module_20713");
    },
    darker() {
      return require("module_20714");
    },
    light() {
      return require("module_20715");
    }
  });
}
export function useBansEmptySource() {
  const obj = shared;
  return _mod9131.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20713");
    },
    darker() {
      return require("module_20714");
    },
    light() {
      return require("module_20715");
    }
  });
}
export function BansEmpty(arg0) {
  const obj = shared;
  const illustrationSource = _mod9131.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20713");
    },
    darker() {
      return require("module_20714");
    },
    light() {
      return require("module_20715");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_20713");
    },
    darker() {
      return require("module_20714");
    },
    light() {
      return require("module_20715");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}