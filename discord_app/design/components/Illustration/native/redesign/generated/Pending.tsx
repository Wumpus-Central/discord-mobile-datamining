// === Module 19691: Pending ===

// Module 19691 (Pending)
import shared from "shared" /* 5196 */;
import FastImageDefault from "FastImage" /* 5907 */;
import _mod9176 from "module_9176" /* 9176 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/Pending.tsx");

export function getPendingSource(theme) {
  return _mod9176.getIllustrationSource(theme, {
    dark() {
      return require("module_19692");
    },
    darker() {
      return require("module_19693");
    },
    light() {
      return require("module_19694");
    }
  });
}
export function usePendingSource() {
  const obj = shared;
  return _mod9176.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_19692");
    },
    darker() {
      return require("module_19693");
    },
    light() {
      return require("module_19694");
    }
  });
}
export function Pending(arg0) {
  const obj = shared;
  const illustrationSource = _mod9176.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_19692");
    },
    darker() {
      return require("module_19693");
    },
    light() {
      return require("module_19694");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_19692");
    },
    darker() {
      return require("module_19693");
    },
    light() {
      return require("module_19694");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}