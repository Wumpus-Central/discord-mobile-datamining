// === Module 10678: AppCrash ===

// Module 10678 (AppCrash)
import shared from "shared" /* 5196 */;
import FastImageDefault from "FastImage" /* 5907 */;
import _mod9176 from "module_9176" /* 9176 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/AppCrash.tsx");

export function getAppCrashSource(theme) {
  return _mod9176.getIllustrationSource(theme, {
    dark() {
      return require("module_10679");
    },
    darker() {
      return require("module_10680");
    },
    light() {
      return require("module_10681");
    }
  });
}
export function useAppCrashSource() {
  const obj = shared;
  return _mod9176.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_10679");
    },
    darker() {
      return require("module_10680");
    },
    light() {
      return require("module_10681");
    }
  });
}
export function AppCrash(arg0) {
  const obj = shared;
  const illustrationSource = _mod9176.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_10679");
    },
    darker() {
      return require("module_10680");
    },
    light() {
      return require("module_10681");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_10679");
    },
    darker() {
      return require("module_10680");
    },
    light() {
      return require("module_10681");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}