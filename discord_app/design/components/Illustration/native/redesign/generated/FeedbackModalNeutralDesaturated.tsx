// === Module 11920: FeedbackModalNeutralDesaturated ===

// Module 11920 (FeedbackModalNeutralDesaturated)
import shared from "shared" /* 5193 */;
import FastImageDefault from "FastImage" /* 5903 */;
import _mod9167 from "module_9167" /* 9167 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/FeedbackModalNeutralDesaturated.tsx");

export function getFeedbackModalNeutralDesaturatedSource(theme) {
  return _mod9167.getIllustrationSource(theme, {
    dark() {
      return require("module_11921");
    },
    darker() {
      return require("module_11922");
    },
    light() {
      return require("module_11923");
    }
  });
}
export function useFeedbackModalNeutralDesaturatedSource() {
  const obj = shared;
  return _mod9167.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11921");
    },
    darker() {
      return require("module_11922");
    },
    light() {
      return require("module_11923");
    }
  });
}
export function FeedbackModalNeutralDesaturated(arg0) {
  const obj = shared;
  const illustrationSource = _mod9167.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11921");
    },
    darker() {
      return require("module_11922");
    },
    light() {
      return require("module_11923");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_11921");
    },
    darker() {
      return require("module_11922");
    },
    light() {
      return require("module_11923");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}