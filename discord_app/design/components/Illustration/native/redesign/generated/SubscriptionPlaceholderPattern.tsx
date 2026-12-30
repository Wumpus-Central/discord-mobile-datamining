// === Module 14658: SubscriptionPlaceholderPattern ===

// Module 14658 (SubscriptionPlaceholderPattern)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6122 */;
import _mod9439 from "module_9439" /* 9439 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/SubscriptionPlaceholderPattern.tsx");

export function getSubscriptionPlaceholderPatternSource(theme) {
  return _mod9439.getIllustrationSource(theme, {
    dark() {
      return require("module_14659");
    },
    darker() {
      return require("module_14660");
    },
    light() {
      return require("module_14661");
    }
  });
}
export function useSubscriptionPlaceholderPatternSource() {
  const obj = shared;
  return _mod9439.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14659");
    },
    darker() {
      return require("module_14660");
    },
    light() {
      return require("module_14661");
    }
  });
}
export function SubscriptionPlaceholderPattern(arg0) {
  const obj = shared;
  const illustrationSource = _mod9439.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14659");
    },
    darker() {
      return require("module_14660");
    },
    light() {
      return require("module_14661");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_14659");
    },
    darker() {
      return require("module_14660");
    },
    light() {
      return require("module_14661");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}