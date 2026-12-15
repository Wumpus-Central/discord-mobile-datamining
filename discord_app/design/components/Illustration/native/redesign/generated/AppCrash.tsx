// === Module 10815: AppCrash ===

// Module 10815 (AppCrash)
import shared from "shared" /* 5314 */;
import FastImageDefault from "FastImage" /* 6022 */;
import _mod9315 from "module_9315" /* 9315 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/AppCrash.tsx");

export function getAppCrashSource(theme) {
  return _mod9315.getIllustrationSource(theme, {
    dark() {
      return require("module_10816");
    },
    darker() {
      return require("module_10817");
    },
    light() {
      return require("module_10818");
    }
  });
}
export function useAppCrashSource() {
  const obj = shared;
  return _mod9315.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_10816");
    },
    darker() {
      return require("module_10817");
    },
    light() {
      return require("module_10818");
    }
  });
}
export function AppCrash(arg0) {
  const obj = shared;
  const illustrationSource = _mod9315.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_10816");
    },
    darker() {
      return require("module_10817");
    },
    light() {
      return require("module_10818");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_10816");
    },
    darker() {
      return require("module_10817");
    },
    light() {
      return require("module_10818");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}