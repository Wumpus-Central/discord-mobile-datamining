// === Module 11562: generated/NoResults ===

// Module 11562 (generated/NoResults)
import shared from "shared" /* 5251 */;
import FastImageDefault from "FastImage" /* 5958 */;
import _mod9244 from "module_9244" /* 9244 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/NoResults.tsx");

export function getNoResultsSource(theme) {
  return _mod9244.getIllustrationSource(theme, {
    dark() {
      return require("module_11563");
    },
    darker() {
      return require("module_11564");
    },
    light() {
      return require("module_11565");
    }
  });
}
export function useNoResultsSource() {
  const obj = shared;
  return _mod9244.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11563");
    },
    darker() {
      return require("module_11564");
    },
    light() {
      return require("module_11565");
    }
  });
}
export function NoResults(arg0) {
  const obj = shared;
  const illustrationSource = _mod9244.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11563");
    },
    darker() {
      return require("module_11564");
    },
    light() {
      return require("module_11565");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_11563");
    },
    darker() {
      return require("module_11564");
    },
    light() {
      return require("module_11565");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}