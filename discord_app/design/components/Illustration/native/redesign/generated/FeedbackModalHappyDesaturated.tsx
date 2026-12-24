// === Module 12546: FeedbackModalHappyDesaturated ===

// Module 12546 (FeedbackModalHappyDesaturated)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6121 */;
import _mod9440 from "module_9440" /* 9440 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/FeedbackModalHappyDesaturated.tsx");

export function getFeedbackModalHappyDesaturatedSource(theme) {
  return _mod9440.getIllustrationSource(theme, {
    dark() {
      return require("module_12547");
    },
    darker() {
      return require("module_12548");
    },
    light() {
      return require("module_12549");
    }
  });
}
export function useFeedbackModalHappyDesaturatedSource() {
  const obj = shared;
  return _mod9440.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12547");
    },
    darker() {
      return require("module_12548");
    },
    light() {
      return require("module_12549");
    }
  });
}
export function FeedbackModalHappyDesaturated(arg0) {
  const obj = shared;
  const illustrationSource = _mod9440.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12547");
    },
    darker() {
      return require("module_12548");
    },
    light() {
      return require("module_12549");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_12547");
    },
    darker() {
      return require("module_12548");
    },
    light() {
      return require("module_12549");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}