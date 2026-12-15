// === Module 20327: StreamEnded ===

// Module 20327 (StreamEnded)
import shared from "shared" /* 5314 */;
import FastImageDefault from "FastImage" /* 6022 */;
import _mod9315 from "module_9315" /* 9315 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/StreamEnded.tsx");

export function getStreamEndedSource(theme) {
  return _mod9315.getIllustrationSource(theme, {
    dark() {
      return require("module_20328");
    },
    darker() {
      return require("module_20329");
    }
  });
}
export function useStreamEndedSource() {
  const obj = shared;
  return _mod9315.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20328");
    },
    darker() {
      return require("module_20329");
    }
  });
}
export function StreamEnded(arg0) {
  const obj = shared;
  const illustrationSource = _mod9315.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20328");
    },
    darker() {
      return require("module_20329");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_20328");
    },
    darker() {
      return require("module_20329");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}