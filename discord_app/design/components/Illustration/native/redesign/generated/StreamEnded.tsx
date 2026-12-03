// === Module 20113: StreamEnded ===

// Module 20113 (StreamEnded)
import shared from "shared" /* 5161 */;
import FastImageDefault from "FastImage" /* 5866 */;
import _mod9131 from "module_9131" /* 9131 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/StreamEnded.tsx");

export function getStreamEndedSource(theme) {
  return _mod9131.getIllustrationSource(theme, {
    dark() {
      return require("module_20114");
    },
    darker() {
      return require("module_20115");
    }
  });
}
export function useStreamEndedSource() {
  const obj = shared;
  return _mod9131.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20114");
    },
    darker() {
      return require("module_20115");
    }
  });
}
export function StreamEnded(arg0) {
  const obj = shared;
  const illustrationSource = _mod9131.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20114");
    },
    darker() {
      return require("module_20115");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_20114");
    },
    darker() {
      return require("module_20115");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}