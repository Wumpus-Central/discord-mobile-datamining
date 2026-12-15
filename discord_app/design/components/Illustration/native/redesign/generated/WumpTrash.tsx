// === Module 18349: WumpTrash ===

// Module 18349 (WumpTrash)
import shared from "shared" /* 5314 */;
import FastImageDefault from "FastImage" /* 6022 */;
import _mod9315 from "module_9315" /* 9315 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/WumpTrash.tsx");

export function getWumpTrashSource(theme) {
  return _mod9315.getIllustrationSource(theme, {
    dark() {
      return require("module_18350");
    },
    darker() {
      return require("module_18351");
    }
  });
}
export function useWumpTrashSource() {
  const obj = shared;
  return _mod9315.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_18350");
    },
    darker() {
      return require("module_18351");
    }
  });
}
export function WumpTrash(arg0) {
  const obj = shared;
  const illustrationSource = _mod9315.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_18350");
    },
    darker() {
      return require("module_18351");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_18350");
    },
    darker() {
      return require("module_18351");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}