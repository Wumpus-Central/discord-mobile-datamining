// === Module 11800: FeedbackModalNeutralDesaturated ===

// Module 11800 (FeedbackModalNeutralDesaturated)
import shared from "shared" /* 5161 */;
import FastImageDefault from "FastImage" /* 5866 */;
import _mod9131 from "module_9131" /* 9131 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/FeedbackModalNeutralDesaturated.tsx");

export function getFeedbackModalNeutralDesaturatedSource(theme) {
  return _mod9131.getIllustrationSource(theme, {
    dark() {
      return require("module_11801");
    },
    darker() {
      return require("module_11802");
    },
    light() {
      return require("module_11803");
    }
  });
}
export function useFeedbackModalNeutralDesaturatedSource() {
  const obj = shared;
  return _mod9131.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11801");
    },
    darker() {
      return require("module_11802");
    },
    light() {
      return require("module_11803");
    }
  });
}
export function FeedbackModalNeutralDesaturated(arg0) {
  const obj = shared;
  const illustrationSource = _mod9131.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11801");
    },
    darker() {
      return require("module_11802");
    },
    light() {
      return require("module_11803");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_11801");
    },
    darker() {
      return require("module_11802");
    },
    light() {
      return require("module_11803");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}