// === Module 14158: SubscriptionPlaceholderPattern ===

// Module 14158 (SubscriptionPlaceholderPattern)
import shared from "shared" /* 5249 */;
import FastImageDefault from "FastImage" /* 5958 */;
import _mod9239 from "module_9239" /* 9239 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/SubscriptionPlaceholderPattern.tsx");

export function getSubscriptionPlaceholderPatternSource(theme) {
  return _mod9239.getIllustrationSource(theme, {
    dark() {
      return require("module_14159");
    },
    darker() {
      return require("module_14160");
    },
    light() {
      return require("module_14161");
    }
  });
}
export function useSubscriptionPlaceholderPatternSource() {
  const obj = shared;
  return _mod9239.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14159");
    },
    darker() {
      return require("module_14160");
    },
    light() {
      return require("module_14161");
    }
  });
}
export function SubscriptionPlaceholderPattern(arg0) {
  const obj = shared;
  const illustrationSource = _mod9239.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14159");
    },
    darker() {
      return require("module_14160");
    },
    light() {
      return require("module_14161");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_14159");
    },
    darker() {
      return require("module_14160");
    },
    light() {
      return require("module_14161");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}