// === Module 12222: FeedbackModalHappyDesaturated ===

// Module 12222 (FeedbackModalHappyDesaturated)
import shared from "shared" /* 5322 */;
import FastImageDefault from "FastImage" /* 6042 */;
import _mod9333 from "module_9333" /* 9333 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/FeedbackModalHappyDesaturated.tsx");

export function getFeedbackModalHappyDesaturatedSource(theme) {
  return _mod9333.getIllustrationSource(theme, {
    dark() {
      return require("module_12223");
    },
    darker() {
      return require("module_12224");
    },
    light() {
      return require("module_12225");
    }
  });
}
export function useFeedbackModalHappyDesaturatedSource() {
  const obj = shared;
  return _mod9333.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12223");
    },
    darker() {
      return require("module_12224");
    },
    light() {
      return require("module_12225");
    }
  });
}
export function FeedbackModalHappyDesaturated(arg0) {
  const obj = shared;
  const illustrationSource = _mod9333.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12223");
    },
    darker() {
      return require("module_12224");
    },
    light() {
      return require("module_12225");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_12223");
    },
    darker() {
      return require("module_12224");
    },
    light() {
      return require("module_12225");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}