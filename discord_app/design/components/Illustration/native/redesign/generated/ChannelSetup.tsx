// === Module 21047: ChannelSetup ===

// Module 21047 (ChannelSetup)
import shared from "shared" /* 5322 */;
import FastImageDefault from "FastImage" /* 6042 */;
import _mod9333 from "module_9333" /* 9333 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/ChannelSetup.tsx");

export function getChannelSetupSource(theme) {
  return _mod9333.getIllustrationSource(theme, {
    dark() {
      return require("module_21048");
    },
    darker() {
      return require("module_21049");
    },
    light() {
      return require("module_21050");
    }
  });
}
export function useChannelSetupSource() {
  const obj = shared;
  return _mod9333.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_21048");
    },
    darker() {
      return require("module_21049");
    },
    light() {
      return require("module_21050");
    }
  });
}
export function ChannelSetup(arg0) {
  const obj = shared;
  const illustrationSource = _mod9333.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_21048");
    },
    darker() {
      return require("module_21049");
    },
    light() {
      return require("module_21050");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_21048");
    },
    darker() {
      return require("module_21049");
    },
    light() {
      return require("module_21050");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}