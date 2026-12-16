// === Module 12211: FeedbackModalHappyDesaturated ===

// Module 12211 (FeedbackModalHappyDesaturated)
import shared from "shared" /* 5317 */;
import FastImageDefault from "FastImage" /* 6027 */;
import _mod9323 from "module_9323" /* 9323 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/FeedbackModalHappyDesaturated.tsx");

export function getFeedbackModalHappyDesaturatedSource(theme) {
  return _mod9323.getIllustrationSource(theme, {
    dark() {
      return require("module_12212");
    },
    darker() {
      return require("module_12213");
    },
    light() {
      return require("module_12214");
    }
  });
}
export function useFeedbackModalHappyDesaturatedSource() {
  const obj = shared;
  return _mod9323.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12212");
    },
    darker() {
      return require("module_12213");
    },
    light() {
      return require("module_12214");
    }
  });
}
export function FeedbackModalHappyDesaturated(arg0) {
  const obj = shared;
  const illustrationSource = _mod9323.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12212");
    },
    darker() {
      return require("module_12213");
    },
    light() {
      return require("module_12214");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_12212");
    },
    darker() {
      return require("module_12213");
    },
    light() {
      return require("module_12214");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}