// === Module 11798: FeedbackModalNeutralDesaturated ===

// Module 11798 (FeedbackModalNeutralDesaturated)
import shared from "shared" /* 5158 */;
import FastImageDefault from "FastImage" /* 5864 */;
import _mod9128 from "module_9128" /* 9128 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/FeedbackModalNeutralDesaturated.tsx");

export function getFeedbackModalNeutralDesaturatedSource(theme) {
  return _mod9128.getIllustrationSource(theme, {
    dark() {
      return require("module_11799");
    },
    darker() {
      return require("module_11800");
    },
    light() {
      return require("module_11801");
    }
  });
}
export function useFeedbackModalNeutralDesaturatedSource() {
  const obj = shared;
  return _mod9128.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11799");
    },
    darker() {
      return require("module_11800");
    },
    light() {
      return require("module_11801");
    }
  });
}
export function FeedbackModalNeutralDesaturated(arg0) {
  const obj = shared;
  const illustrationSource = _mod9128.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11799");
    },
    darker() {
      return require("module_11800");
    },
    light() {
      return require("module_11801");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_11799");
    },
    darker() {
      return require("module_11800");
    },
    light() {
      return require("module_11801");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}