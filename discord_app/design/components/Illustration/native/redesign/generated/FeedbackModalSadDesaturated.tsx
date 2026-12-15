// === Module 12140: FeedbackModalSadDesaturated ===

// Module 12140 (FeedbackModalSadDesaturated)
import shared from "shared" /* 5314 */;
import FastImageDefault from "FastImage" /* 6022 */;
import _mod9315 from "module_9315" /* 9315 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/FeedbackModalSadDesaturated.tsx");

export function getFeedbackModalSadDesaturatedSource(theme) {
  return _mod9315.getIllustrationSource(theme, {
    dark() {
      return require("module_12141");
    },
    darker() {
      return require("module_12142");
    },
    light() {
      return require("module_12143");
    }
  });
}
export function useFeedbackModalSadDesaturatedSource() {
  const obj = shared;
  return _mod9315.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12141");
    },
    darker() {
      return require("module_12142");
    },
    light() {
      return require("module_12143");
    }
  });
}
export function FeedbackModalSadDesaturated(arg0) {
  const obj = shared;
  const illustrationSource = _mod9315.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12141");
    },
    darker() {
      return require("module_12142");
    },
    light() {
      return require("module_12143");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_12141");
    },
    darker() {
      return require("module_12142");
    },
    light() {
      return require("module_12143");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}