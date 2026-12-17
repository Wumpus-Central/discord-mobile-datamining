// === Module 11657: generated/NoResults ===

// Module 11657 (generated/NoResults)
import shared from "shared" /* 5322 */;
import FastImageDefault from "FastImage" /* 6042 */;
import _mod9333 from "module_9333" /* 9333 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/NoResults.tsx");

export function getNoResultsSource(theme) {
  return _mod9333.getIllustrationSource(theme, {
    dark() {
      return require("module_11658");
    },
    darker() {
      return require("module_11659");
    },
    light() {
      return require("module_11660");
    }
  });
}
export function useNoResultsSource() {
  const obj = shared;
  return _mod9333.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11658");
    },
    darker() {
      return require("module_11659");
    },
    light() {
      return require("module_11660");
    }
  });
}
export function NoResults(arg0) {
  const obj = shared;
  const illustrationSource = _mod9333.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11658");
    },
    darker() {
      return require("module_11659");
    },
    light() {
      return require("module_11660");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_11658");
    },
    darker() {
      return require("module_11659");
    },
    light() {
      return require("module_11660");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}