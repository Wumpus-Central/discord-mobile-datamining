// === Module 11863: FeedbackModalSadDesaturated ===

// Module 11863 (FeedbackModalSadDesaturated)
import shared from "shared" /* 5225 */;
import FastImageDefault from "FastImage" /* 5930 */;
import _mod9195 from "module_9195" /* 9195 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/FeedbackModalSadDesaturated.tsx");

export function getFeedbackModalSadDesaturatedSource(theme) {
  return _mod9195.getIllustrationSource(theme, {
    dark() {
      return require("module_11864");
    },
    darker() {
      return require("module_11865");
    },
    light() {
      return require("module_11866");
    }
  });
}
export function useFeedbackModalSadDesaturatedSource() {
  const obj = shared;
  return _mod9195.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11864");
    },
    darker() {
      return require("module_11865");
    },
    light() {
      return require("module_11866");
    }
  });
}
export function FeedbackModalSadDesaturated(arg0) {
  const obj = shared;
  const illustrationSource = _mod9195.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11864");
    },
    darker() {
      return require("module_11865");
    },
    light() {
      return require("module_11866");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_11864");
    },
    darker() {
      return require("module_11865");
    },
    light() {
      return require("module_11866");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}