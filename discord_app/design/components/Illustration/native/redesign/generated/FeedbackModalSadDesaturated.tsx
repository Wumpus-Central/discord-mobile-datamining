// === Module 12528: FeedbackModalSadDesaturated ===

// Module 12528 (FeedbackModalSadDesaturated)
import shared from "shared" /* 5403 */;
import FastImageDefault from "FastImage" /* 6119 */;
import _mod9435 from "module_9435" /* 9435 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/FeedbackModalSadDesaturated.tsx");

export function getFeedbackModalSadDesaturatedSource(theme) {
  return _mod9435.getIllustrationSource(theme, {
    dark() {
      return require("module_12529");
    },
    darker() {
      return require("module_12530");
    },
    light() {
      return require("module_12531");
    }
  });
}
export function useFeedbackModalSadDesaturatedSource() {
  const obj = shared;
  return _mod9435.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12529");
    },
    darker() {
      return require("module_12530");
    },
    light() {
      return require("module_12531");
    }
  });
}
export function FeedbackModalSadDesaturated(arg0) {
  const obj = shared;
  const illustrationSource = _mod9435.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12529");
    },
    darker() {
      return require("module_12530");
    },
    light() {
      return require("module_12531");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_12529");
    },
    darker() {
      return require("module_12530");
    },
    light() {
      return require("module_12531");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}