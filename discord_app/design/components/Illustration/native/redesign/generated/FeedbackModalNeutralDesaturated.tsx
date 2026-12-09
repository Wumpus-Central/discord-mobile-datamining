// === Module 12001: FeedbackModalNeutralDesaturated ===

// Module 12001 (FeedbackModalNeutralDesaturated)
import shared from "shared" /* 5211 */;
import FastImageDefault from "FastImage" /* 5921 */;
import _mod9192 from "module_9192" /* 9192 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/FeedbackModalNeutralDesaturated.tsx");

export function getFeedbackModalNeutralDesaturatedSource(theme) {
  return _mod9192.getIllustrationSource(theme, {
    dark() {
      return require("module_12002");
    },
    darker() {
      return require("module_12003");
    },
    light() {
      return require("module_12004");
    }
  });
}
export function useFeedbackModalNeutralDesaturatedSource() {
  const obj = shared;
  return _mod9192.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12002");
    },
    darker() {
      return require("module_12003");
    },
    light() {
      return require("module_12004");
    }
  });
}
export function FeedbackModalNeutralDesaturated(arg0) {
  const obj = shared;
  const illustrationSource = _mod9192.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12002");
    },
    darker() {
      return require("module_12003");
    },
    light() {
      return require("module_12004");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_12002");
    },
    darker() {
      return require("module_12003");
    },
    light() {
      return require("module_12004");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}