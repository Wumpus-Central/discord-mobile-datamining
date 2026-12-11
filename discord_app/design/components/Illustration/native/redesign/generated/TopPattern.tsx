// === Module 14174: TopPattern ===

// Module 14174 (TopPattern)
import shared from "shared" /* 5249 */;
import FastImageDefault from "FastImage" /* 5958 */;
import _mod9239 from "module_9239" /* 9239 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/TopPattern.tsx");

export function getTopPatternSource(theme) {
  return _mod9239.getIllustrationSource(theme, {
    dark() {
      return require("module_14175");
    },
    darker() {
      return require("module_14176");
    },
    light() {
      return require("module_14177");
    }
  });
}
export function useTopPatternSource() {
  const obj = shared;
  return _mod9239.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14175");
    },
    darker() {
      return require("module_14176");
    },
    light() {
      return require("module_14177");
    }
  });
}
export function TopPattern(arg0) {
  const obj = shared;
  const illustrationSource = _mod9239.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14175");
    },
    darker() {
      return require("module_14176");
    },
    light() {
      return require("module_14177");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_14175");
    },
    darker() {
      return require("module_14176");
    },
    light() {
      return require("module_14177");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}