// === Module 19864: Pending ===

// Module 19864 (Pending)
import shared from "shared" /* 5225 */;
import FastImageDefault from "FastImage" /* 5930 */;
import _mod9195 from "module_9195" /* 9195 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/Pending.tsx");

export function getPendingSource(theme) {
  return _mod9195.getIllustrationSource(theme, {
    dark() {
      return require("module_19865");
    },
    darker() {
      return require("module_19866");
    },
    light() {
      return require("module_19867");
    }
  });
}
export function usePendingSource() {
  const obj = shared;
  return _mod9195.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_19865");
    },
    darker() {
      return require("module_19866");
    },
    light() {
      return require("module_19867");
    }
  });
}
export function Pending(arg0) {
  const obj = shared;
  const illustrationSource = _mod9195.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_19865");
    },
    darker() {
      return require("module_19866");
    },
    light() {
      return require("module_19867");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_19865");
    },
    darker() {
      return require("module_19866");
    },
    light() {
      return require("module_19867");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}