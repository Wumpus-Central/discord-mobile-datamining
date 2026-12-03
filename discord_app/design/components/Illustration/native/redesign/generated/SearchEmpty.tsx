// === Module 10890: SearchEmpty ===

// Module 10890 (SearchEmpty)
import shared from "shared" /* 5158 */;
import FastImageDefault from "FastImage" /* 5864 */;
import _mod9128 from "module_9128" /* 9128 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/SearchEmpty.tsx");

export function getSearchEmptySource(theme) {
  return _mod9128.getIllustrationSource(theme, {
    dark() {
      return require("module_10891");
    },
    darker() {
      return require("module_10892");
    },
    light() {
      return require("module_10893");
    }
  });
}
export function useSearchEmptySource() {
  const obj = shared;
  return _mod9128.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_10891");
    },
    darker() {
      return require("module_10892");
    },
    light() {
      return require("module_10893");
    }
  });
}
export function SearchEmpty(arg0) {
  const obj = shared;
  const illustrationSource = _mod9128.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_10891");
    },
    darker() {
      return require("module_10892");
    },
    light() {
      return require("module_10893");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_10891");
    },
    darker() {
      return require("module_10892");
    },
    light() {
      return require("module_10893");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}