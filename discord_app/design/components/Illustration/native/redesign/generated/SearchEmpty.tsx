// === Module 11600: SearchEmpty ===

// Module 11600 (SearchEmpty)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6122 */;
import _mod9439 from "module_9439" /* 9439 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/SearchEmpty.tsx");

export function getSearchEmptySource(theme) {
  return _mod9439.getIllustrationSource(theme, {
    dark() {
      return require("module_11601");
    },
    darker() {
      return require("module_11602");
    },
    light() {
      return require("module_11603");
    }
  });
}
export function useSearchEmptySource() {
  const obj = shared;
  return _mod9439.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11601");
    },
    darker() {
      return require("module_11602");
    },
    light() {
      return require("module_11603");
    }
  });
}
export function SearchEmpty(arg0) {
  const obj = shared;
  const illustrationSource = _mod9439.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11601");
    },
    darker() {
      return require("module_11602");
    },
    light() {
      return require("module_11603");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_11601");
    },
    darker() {
      return require("module_11602");
    },
    light() {
      return require("module_11603");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}