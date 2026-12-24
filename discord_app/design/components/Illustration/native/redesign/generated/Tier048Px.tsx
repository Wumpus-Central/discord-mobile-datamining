// === Module 14577: Tier048Px ===

// Module 14577 (Tier048Px)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6121 */;
import _mod9440 from "module_9440" /* 9440 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/Tier048Px.tsx");

export function getTier048PxSource(theme) {
  return _mod9440.getIllustrationSource(theme, {
    dark() {
      return require("module_14578");
    },
    darker() {
      return require("module_14579");
    },
    light() {
      return require("module_14580");
    }
  });
}
export function useTier048PxSource() {
  const obj = shared;
  return _mod9440.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14578");
    },
    darker() {
      return require("module_14579");
    },
    light() {
      return require("module_14580");
    }
  });
}
export function Tier048Px(arg0) {
  const obj = shared;
  const illustrationSource = _mod9440.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14578");
    },
    darker() {
      return require("module_14579");
    },
    light() {
      return require("module_14580");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_14578");
    },
    darker() {
      return require("module_14579");
    },
    light() {
      return require("module_14580");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}