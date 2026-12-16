// === Module 14261: SubscriptionPlaceholderPattern ===

// Module 14261 (SubscriptionPlaceholderPattern)
import shared from "shared" /* 5317 */;
import FastImageDefault from "FastImage" /* 6027 */;
import _mod9321 from "module_9321" /* 9321 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/SubscriptionPlaceholderPattern.tsx");

export function getSubscriptionPlaceholderPatternSource(theme) {
  return _mod9321.getIllustrationSource(theme, {
    dark() {
      return require("module_14262");
    },
    darker() {
      return require("module_14263");
    },
    light() {
      return require("module_14264");
    }
  });
}
export function useSubscriptionPlaceholderPatternSource() {
  const obj = shared;
  return _mod9321.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14262");
    },
    darker() {
      return require("module_14263");
    },
    light() {
      return require("module_14264");
    }
  });
}
export function SubscriptionPlaceholderPattern(arg0) {
  const obj = shared;
  const illustrationSource = _mod9321.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14262");
    },
    darker() {
      return require("module_14263");
    },
    light() {
      return require("module_14264");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_14262");
    },
    darker() {
      return require("module_14263");
    },
    light() {
      return require("module_14264");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}