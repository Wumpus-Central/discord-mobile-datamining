// === Module 12006: FeedbackModalHappyDesaturated ===

// Module 12006 (FeedbackModalHappyDesaturated)
import shared from "shared" /* 5211 */;
import FastImageDefault from "FastImage" /* 5921 */;
import _mod9192 from "module_9192" /* 9192 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/FeedbackModalHappyDesaturated.tsx");

export function getFeedbackModalHappyDesaturatedSource(theme) {
  return _mod9192.getIllustrationSource(theme, {
    dark() {
      return require("module_12007");
    },
    darker() {
      return require("module_12008");
    },
    light() {
      return require("module_12009");
    }
  });
}
export function useFeedbackModalHappyDesaturatedSource() {
  const obj = shared;
  return _mod9192.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12007");
    },
    darker() {
      return require("module_12008");
    },
    light() {
      return require("module_12009");
    }
  });
}
export function FeedbackModalHappyDesaturated(arg0) {
  const obj = shared;
  const illustrationSource = _mod9192.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12007");
    },
    darker() {
      return require("module_12008");
    },
    light() {
      return require("module_12009");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_12007");
    },
    darker() {
      return require("module_12008");
    },
    light() {
      return require("module_12009");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}