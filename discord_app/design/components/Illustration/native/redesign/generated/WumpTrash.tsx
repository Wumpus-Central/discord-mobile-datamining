// === Module 18408: WumpTrash ===

// Module 18408 (WumpTrash)
import shared from "shared" /* 5322 */;
import FastImageDefault from "FastImage" /* 6042 */;
import _mod9333 from "module_9333" /* 9333 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/WumpTrash.tsx");

export function getWumpTrashSource(theme) {
  return _mod9333.getIllustrationSource(theme, {
    dark() {
      return require("module_18409");
    },
    darker() {
      return require("module_18410");
    }
  });
}
export function useWumpTrashSource() {
  const obj = shared;
  return _mod9333.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_18409");
    },
    darker() {
      return require("module_18410");
    }
  });
}
export function WumpTrash(arg0) {
  const obj = shared;
  const illustrationSource = _mod9333.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_18409");
    },
    darker() {
      return require("module_18410");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_18409");
    },
    darker() {
      return require("module_18410");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}