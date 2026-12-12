// === Module 12078: FeedbackModalHappyDesaturated ===

// Module 12078 (FeedbackModalHappyDesaturated)
import shared from "shared" /* 5251 */;
import FastImageDefault from "FastImage" /* 5958 */;
import _mod9244 from "module_9244" /* 9244 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/FeedbackModalHappyDesaturated.tsx");

export function getFeedbackModalHappyDesaturatedSource(theme) {
  return _mod9244.getIllustrationSource(theme, {
    dark() {
      return require("module_12079");
    },
    darker() {
      return require("module_12080");
    },
    light() {
      return require("module_12081");
    }
  });
}
export function useFeedbackModalHappyDesaturatedSource() {
  const obj = shared;
  return _mod9244.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12079");
    },
    darker() {
      return require("module_12080");
    },
    light() {
      return require("module_12081");
    }
  });
}
export function FeedbackModalHappyDesaturated(arg0) {
  const obj = shared;
  const illustrationSource = _mod9244.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12079");
    },
    darker() {
      return require("module_12080");
    },
    light() {
      return require("module_12081");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_12079");
    },
    darker() {
      return require("module_12080");
    },
    light() {
      return require("module_12081");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}