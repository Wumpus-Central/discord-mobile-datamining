// === Module 11478: generated/NoResults ===

// Module 11478 (generated/NoResults)
import shared from "shared" /* 5196 */;
import FastImageDefault from "FastImage" /* 5907 */;
import _mod9176 from "module_9176" /* 9176 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/NoResults.tsx");

export function getNoResultsSource(theme) {
  return _mod9176.getIllustrationSource(theme, {
    dark() {
      return require("module_11479");
    },
    darker() {
      return require("module_11480");
    },
    light() {
      return require("module_11481");
    }
  });
}
export function useNoResultsSource() {
  const obj = shared;
  return _mod9176.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11479");
    },
    darker() {
      return require("module_11480");
    },
    light() {
      return require("module_11481");
    }
  });
}
export function NoResults(arg0) {
  const obj = shared;
  const illustrationSource = _mod9176.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11479");
    },
    darker() {
      return require("module_11480");
    },
    light() {
      return require("module_11481");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_11479");
    },
    darker() {
      return require("module_11480");
    },
    light() {
      return require("module_11481");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}