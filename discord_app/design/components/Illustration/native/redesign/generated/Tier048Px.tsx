// === Module 14757: Tier048Px ===

// Module 14757 (Tier048Px)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6122 */;
import _mod9441 from "module_9441" /* 9441 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/Tier048Px.tsx");

export function getTier048PxSource(theme) {
  return _mod9441.getIllustrationSource(theme, {
    dark() {
      return require("module_14758");
    },
    darker() {
      return require("module_14759");
    },
    light() {
      return require("module_14760");
    }
  });
}
export function useTier048PxSource() {
  const obj = shared;
  return _mod9441.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14758");
    },
    darker() {
      return require("module_14759");
    },
    light() {
      return require("module_14760");
    }
  });
}
export function Tier048Px(arg0) {
  const obj = shared;
  const illustrationSource = _mod9441.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14758");
    },
    darker() {
      return require("module_14759");
    },
    light() {
      return require("module_14760");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_14758");
    },
    darker() {
      return require("module_14759");
    },
    light() {
      return require("module_14760");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}