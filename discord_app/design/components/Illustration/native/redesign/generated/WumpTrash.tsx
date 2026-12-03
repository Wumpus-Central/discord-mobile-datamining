// === Module 17871: WumpTrash ===

// Module 17871 (WumpTrash)
import shared from "shared" /* 5158 */;
import FastImageDefault from "FastImage" /* 5864 */;
import _mod9128 from "module_9128" /* 9128 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/WumpTrash.tsx");

export function getWumpTrashSource(theme) {
  return _mod9128.getIllustrationSource(theme, {
    dark() {
      return require("module_17872");
    },
    darker() {
      return require("module_17873");
    }
  });
}
export function useWumpTrashSource() {
  const obj = shared;
  return _mod9128.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_17872");
    },
    darker() {
      return require("module_17873");
    }
  });
}
export function WumpTrash(arg0) {
  const obj = shared;
  const illustrationSource = _mod9128.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_17872");
    },
    darker() {
      return require("module_17873");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_17872");
    },
    darker() {
      return require("module_17873");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}