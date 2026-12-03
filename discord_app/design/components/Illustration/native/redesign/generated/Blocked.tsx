// === Module 16477: Blocked ===

// Module 16477 (Blocked)
import shared from "shared" /* 5158 */;
import FastImageDefault from "FastImage" /* 5864 */;
import _mod9128 from "module_9128" /* 9128 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/Blocked.tsx");

export function getBlockedSource(theme) {
  return _mod9128.getIllustrationSource(theme, {
    dark() {
      return require("module_16478");
    },
    darker() {
      return require("module_16479");
    },
    light() {
      return require("module_16480");
    }
  });
}
export function useBlockedSource() {
  const obj = shared;
  return _mod9128.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_16478");
    },
    darker() {
      return require("module_16479");
    },
    light() {
      return require("module_16480");
    }
  });
}
export function Blocked(arg0) {
  const obj = shared;
  const illustrationSource = _mod9128.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_16478");
    },
    darker() {
      return require("module_16479");
    },
    light() {
      return require("module_16480");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_16478");
    },
    darker() {
      return require("module_16479");
    },
    light() {
      return require("module_16480");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}