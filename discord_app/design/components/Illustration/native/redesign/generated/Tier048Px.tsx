// === Module 14568: Tier048Px ===

// Module 14568 (Tier048Px)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6121 */;
import _mod9437 from "module_9437" /* 9437 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/Tier048Px.tsx");

export function getTier048PxSource(theme) {
  return _mod9437.getIllustrationSource(theme, {
    dark() {
      return require("module_14569");
    },
    darker() {
      return require("module_14570");
    },
    light() {
      return require("module_14571");
    }
  });
}
export function useTier048PxSource() {
  const obj = shared;
  return _mod9437.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14569");
    },
    darker() {
      return require("module_14570");
    },
    light() {
      return require("module_14571");
    }
  });
}
export function Tier048Px(arg0) {
  const obj = shared;
  const illustrationSource = _mod9437.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14569");
    },
    darker() {
      return require("module_14570");
    },
    light() {
      return require("module_14571");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_14569");
    },
    darker() {
      return require("module_14570");
    },
    light() {
      return require("module_14571");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}