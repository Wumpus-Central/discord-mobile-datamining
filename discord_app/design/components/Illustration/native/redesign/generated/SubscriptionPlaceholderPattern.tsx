// === Module 14254: SubscriptionPlaceholderPattern ===

// Module 14254 (SubscriptionPlaceholderPattern)
import shared from "shared" /* 5314 */;
import FastImageDefault from "FastImage" /* 6022 */;
import _mod9315 from "module_9315" /* 9315 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/SubscriptionPlaceholderPattern.tsx");

export function getSubscriptionPlaceholderPatternSource(theme) {
  return _mod9315.getIllustrationSource(theme, {
    dark() {
      return require("module_14255");
    },
    darker() {
      return require("module_14256");
    },
    light() {
      return require("module_14257");
    }
  });
}
export function useSubscriptionPlaceholderPatternSource() {
  const obj = shared;
  return _mod9315.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14255");
    },
    darker() {
      return require("module_14256");
    },
    light() {
      return require("module_14257");
    }
  });
}
export function SubscriptionPlaceholderPattern(arg0) {
  const obj = shared;
  const illustrationSource = _mod9315.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14255");
    },
    darker() {
      return require("module_14256");
    },
    light() {
      return require("module_14257");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_14255");
    },
    darker() {
      return require("module_14256");
    },
    light() {
      return require("module_14257");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}