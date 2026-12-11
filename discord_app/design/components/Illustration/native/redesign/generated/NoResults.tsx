// === Module 11535: generated/NoResults ===

// Module 11535 (generated/NoResults)
import shared from "shared" /* 5245 */;
import FastImageDefault from "FastImage" /* 5955 */;
import _mod9228 from "module_9228" /* 9228 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/NoResults.tsx");

export function getNoResultsSource(theme) {
  return _mod9228.getIllustrationSource(theme, {
    dark() {
      return require("module_11536");
    },
    darker() {
      return require("module_11537");
    },
    light() {
      return require("module_11538");
    }
  });
}
export function useNoResultsSource() {
  const obj = shared;
  return _mod9228.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11536");
    },
    darker() {
      return require("module_11537");
    },
    light() {
      return require("module_11538");
    }
  });
}
export function NoResults(arg0) {
  const obj = shared;
  const illustrationSource = _mod9228.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11536");
    },
    darker() {
      return require("module_11537");
    },
    light() {
      return require("module_11538");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_11536");
    },
    darker() {
      return require("module_11537");
    },
    light() {
      return require("module_11538");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}