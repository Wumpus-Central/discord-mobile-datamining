// === Module 12535: FeedbackModalNeutralDesaturated ===

// Module 12535 (FeedbackModalNeutralDesaturated)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6121 */;
import _mod9437 from "module_9437" /* 9437 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/FeedbackModalNeutralDesaturated.tsx");

export function getFeedbackModalNeutralDesaturatedSource(theme) {
  return _mod9437.getIllustrationSource(theme, {
    dark() {
      return require("module_12536");
    },
    darker() {
      return require("module_12537");
    },
    light() {
      return require("module_12538");
    }
  });
}
export function useFeedbackModalNeutralDesaturatedSource() {
  const obj = shared;
  return _mod9437.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12536");
    },
    darker() {
      return require("module_12537");
    },
    light() {
      return require("module_12538");
    }
  });
}
export function FeedbackModalNeutralDesaturated(arg0) {
  const obj = shared;
  const illustrationSource = _mod9437.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12536");
    },
    darker() {
      return require("module_12537");
    },
    light() {
      return require("module_12538");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_12536");
    },
    darker() {
      return require("module_12537");
    },
    light() {
      return require("module_12538");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}