// === Module 14403: Tier048Px ===

// Module 14403 (Tier048Px)
import shared from "shared" /* 5306 */;
import FastImageDefault from "FastImage" /* 6023 */;
import _mod9321 from "module_9321" /* 9321 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/Tier048Px.tsx");

export function getTier048PxSource(theme) {
  return _mod9321.getIllustrationSource(theme, {
    dark() {
      return require("module_14404");
    },
    darker() {
      return require("module_14405");
    },
    light() {
      return require("module_14406");
    }
  });
}
export function useTier048PxSource() {
  const obj = shared;
  return _mod9321.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14404");
    },
    darker() {
      return require("module_14405");
    },
    light() {
      return require("module_14406");
    }
  });
}
export function Tier048Px(arg0) {
  const obj = shared;
  const illustrationSource = _mod9321.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14404");
    },
    darker() {
      return require("module_14405");
    },
    light() {
      return require("module_14406");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_14404");
    },
    darker() {
      return require("module_14405");
    },
    light() {
      return require("module_14406");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}