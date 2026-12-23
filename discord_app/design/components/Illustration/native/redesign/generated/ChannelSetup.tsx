// === Module 21184: ChannelSetup ===

// Module 21184 (ChannelSetup)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6121 */;
import _mod9437 from "module_9437" /* 9437 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/ChannelSetup.tsx");

export function getChannelSetupSource(theme) {
  return _mod9437.getIllustrationSource(theme, {
    dark() {
      return require("module_21185");
    },
    darker() {
      return require("module_21186");
    },
    light() {
      return require("module_21187");
    }
  });
}
export function useChannelSetupSource() {
  const obj = shared;
  return _mod9437.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_21185");
    },
    darker() {
      return require("module_21186");
    },
    light() {
      return require("module_21187");
    }
  });
}
export function ChannelSetup(arg0) {
  const obj = shared;
  const illustrationSource = _mod9437.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_21185");
    },
    darker() {
      return require("module_21186");
    },
    light() {
      return require("module_21187");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_21185");
    },
    darker() {
      return require("module_21186");
    },
    light() {
      return require("module_21187");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}