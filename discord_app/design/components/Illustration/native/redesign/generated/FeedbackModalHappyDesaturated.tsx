// === Module 12780: FeedbackModalHappyDesaturated ===

// Module 12780 (FeedbackModalHappyDesaturated)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6122 */;
import _mod9442 from "module_9442" /* 9442 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/FeedbackModalHappyDesaturated.tsx");

export function getFeedbackModalHappyDesaturatedSource(theme) {
  return _mod9442.getIllustrationSource(theme, {
    dark() {
      return require("module_12781");
    },
    darker() {
      return require("module_12782");
    },
    light() {
      return require("module_12783");
    }
  });
}
export function useFeedbackModalHappyDesaturatedSource() {
  const obj = shared;
  return _mod9442.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12781");
    },
    darker() {
      return require("module_12782");
    },
    light() {
      return require("module_12783");
    }
  });
}
export function FeedbackModalHappyDesaturated(arg0) {
  const obj = shared;
  const illustrationSource = _mod9442.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12781");
    },
    darker() {
      return require("module_12782");
    },
    light() {
      return require("module_12783");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_12781");
    },
    darker() {
      return require("module_12782");
    },
    light() {
      return require("module_12783");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}