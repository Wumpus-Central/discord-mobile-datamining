// === Module 11678: generated/NoResults ===

// Module 11678 (generated/NoResults)
import shared from "shared" /* 5334 */;
import FastImageDefault from "FastImage" /* 6051 */;
import _mod9349 from "module_9349" /* 9349 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/NoResults.tsx");

export function getNoResultsSource(theme) {
  return _mod9349.getIllustrationSource(theme, {
    dark() {
      return require("module_11679");
    },
    darker() {
      return require("module_11680");
    },
    light() {
      return require("module_11681");
    }
  });
}
export function useNoResultsSource() {
  const obj = shared;
  return _mod9349.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11679");
    },
    darker() {
      return require("module_11680");
    },
    light() {
      return require("module_11681");
    }
  });
}
export function NoResults(arg0) {
  const obj = shared;
  const illustrationSource = _mod9349.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11679");
    },
    darker() {
      return require("module_11680");
    },
    light() {
      return require("module_11681");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_11679");
    },
    darker() {
      return require("module_11680");
    },
    light() {
      return require("module_11681");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}