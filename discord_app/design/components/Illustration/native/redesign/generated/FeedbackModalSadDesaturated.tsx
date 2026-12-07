// === Module 11952: FeedbackModalSadDesaturated ===

// Module 11952 (FeedbackModalSadDesaturated)
import shared from "shared" /* 5193 */;
import FastImageDefault from "FastImage" /* 5904 */;
import _mod9168 from "module_9168" /* 9168 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/FeedbackModalSadDesaturated.tsx");

export function getFeedbackModalSadDesaturatedSource(theme) {
  return _mod9168.getIllustrationSource(theme, {
    dark() {
      return require("module_11953");
    },
    darker() {
      return require("module_11954");
    },
    light() {
      return require("module_11955");
    }
  });
}
export function useFeedbackModalSadDesaturatedSource() {
  const obj = shared;
  return _mod9168.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11953");
    },
    darker() {
      return require("module_11954");
    },
    light() {
      return require("module_11955");
    }
  });
}
export function FeedbackModalSadDesaturated(arg0) {
  const obj = shared;
  const illustrationSource = _mod9168.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11953");
    },
    darker() {
      return require("module_11954");
    },
    light() {
      return require("module_11955");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_11953");
    },
    darker() {
      return require("module_11954");
    },
    light() {
      return require("module_11955");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}