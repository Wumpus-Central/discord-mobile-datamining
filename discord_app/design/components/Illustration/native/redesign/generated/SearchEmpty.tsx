// === Module 11582: SearchEmpty ===

// Module 11582 (SearchEmpty)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6121 */;
import _mod9440 from "module_9440" /* 9440 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/SearchEmpty.tsx");

export function getSearchEmptySource(theme) {
  return _mod9440.getIllustrationSource(theme, {
    dark() {
      return require("module_11583");
    },
    darker() {
      return require("module_11584");
    },
    light() {
      return require("module_11585");
    }
  });
}
export function useSearchEmptySource() {
  const obj = shared;
  return _mod9440.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11583");
    },
    darker() {
      return require("module_11584");
    },
    light() {
      return require("module_11585");
    }
  });
}
export function SearchEmpty(arg0) {
  const obj = shared;
  const illustrationSource = _mod9440.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11583");
    },
    darker() {
      return require("module_11584");
    },
    light() {
      return require("module_11585");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_11583");
    },
    darker() {
      return require("module_11584");
    },
    light() {
      return require("module_11585");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}