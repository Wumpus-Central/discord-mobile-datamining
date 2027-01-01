// === Module 12769: FeedbackModalHappyDesaturated ===

// Module 12769 (FeedbackModalHappyDesaturated)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6122 */;
import _mod9441 from "module_9441" /* 9441 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/FeedbackModalHappyDesaturated.tsx");

export function getFeedbackModalHappyDesaturatedSource(theme) {
  return _mod9441.getIllustrationSource(theme, {
    dark() {
      return require("module_12770");
    },
    darker() {
      return require("module_12771");
    },
    light() {
      return require("module_12772");
    }
  });
}
export function useFeedbackModalHappyDesaturatedSource() {
  const obj = shared;
  return _mod9441.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12770");
    },
    darker() {
      return require("module_12771");
    },
    light() {
      return require("module_12772");
    }
  });
}
export function FeedbackModalHappyDesaturated(arg0) {
  const obj = shared;
  const illustrationSource = _mod9441.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12770");
    },
    darker() {
      return require("module_12771");
    },
    light() {
      return require("module_12772");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_12770");
    },
    darker() {
      return require("module_12771");
    },
    light() {
      return require("module_12772");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}