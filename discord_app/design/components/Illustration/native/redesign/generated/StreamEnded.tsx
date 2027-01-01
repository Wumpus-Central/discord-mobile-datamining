// === Module 20635: StreamEnded ===

// Module 20635 (StreamEnded)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6122 */;
import _mod9441 from "module_9441" /* 9441 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/StreamEnded.tsx");

export function getStreamEndedSource(theme) {
  return _mod9441.getIllustrationSource(theme, {
    dark() {
      return require("module_20636");
    },
    darker() {
      return require("module_20637");
    }
  });
}
export function useStreamEndedSource() {
  const obj = shared;
  return _mod9441.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20636");
    },
    darker() {
      return require("module_20637");
    }
  });
}
export function StreamEnded(arg0) {
  const obj = shared;
  const illustrationSource = _mod9441.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20636");
    },
    darker() {
      return require("module_20637");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_20636");
    },
    darker() {
      return require("module_20637");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}