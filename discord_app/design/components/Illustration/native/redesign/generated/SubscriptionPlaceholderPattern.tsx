// === Module 14065: SubscriptionPlaceholderPattern ===

// Module 14065 (SubscriptionPlaceholderPattern)
import shared from "shared" /* 5193 */;
import FastImageDefault from "FastImage" /* 5904 */;
import _mod9168 from "module_9168" /* 9168 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/SubscriptionPlaceholderPattern.tsx");

export function getSubscriptionPlaceholderPatternSource(theme) {
  return _mod9168.getIllustrationSource(theme, {
    dark() {
      return require("module_14066");
    },
    darker() {
      return require("module_14067");
    },
    light() {
      return require("module_14068");
    }
  });
}
export function useSubscriptionPlaceholderPatternSource() {
  const obj = shared;
  return _mod9168.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14066");
    },
    darker() {
      return require("module_14067");
    },
    light() {
      return require("module_14068");
    }
  });
}
export function SubscriptionPlaceholderPattern(arg0) {
  const obj = shared;
  const illustrationSource = _mod9168.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14066");
    },
    darker() {
      return require("module_14067");
    },
    light() {
      return require("module_14068");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_14066");
    },
    darker() {
      return require("module_14067");
    },
    light() {
      return require("module_14068");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}