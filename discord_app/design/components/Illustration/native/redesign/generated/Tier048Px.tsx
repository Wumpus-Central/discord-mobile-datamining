// === Module 13963: Tier048Px ===

// Module 13963 (Tier048Px)
import shared from "shared" /* 5225 */;
import FastImageDefault from "FastImage" /* 5930 */;
import _mod9195 from "module_9195" /* 9195 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/Tier048Px.tsx");

export function getTier048PxSource(theme) {
  return _mod9195.getIllustrationSource(theme, {
    dark() {
      return require("module_13964");
    },
    darker() {
      return require("module_13965");
    },
    light() {
      return require("module_13966");
    }
  });
}
export function useTier048PxSource() {
  const obj = shared;
  return _mod9195.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_13964");
    },
    darker() {
      return require("module_13965");
    },
    light() {
      return require("module_13966");
    }
  });
}
export function Tier048Px(arg0) {
  const obj = shared;
  const illustrationSource = _mod9195.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_13964");
    },
    darker() {
      return require("module_13965");
    },
    light() {
      return require("module_13966");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_13964");
    },
    darker() {
      return require("module_13965");
    },
    light() {
      return require("module_13966");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}