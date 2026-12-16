// === Module 21003: ChannelSetup ===

// Module 21003 (ChannelSetup)
import shared from "shared" /* 5317 */;
import FastImageDefault from "FastImage" /* 6027 */;
import _mod9323 from "module_9323" /* 9323 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/ChannelSetup.tsx");

export function getChannelSetupSource(theme) {
  return _mod9323.getIllustrationSource(theme, {
    dark() {
      return require("module_21004");
    },
    darker() {
      return require("module_21005");
    },
    light() {
      return require("module_21006");
    }
  });
}
export function useChannelSetupSource() {
  const obj = shared;
  return _mod9323.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_21004");
    },
    darker() {
      return require("module_21005");
    },
    light() {
      return require("module_21006");
    }
  });
}
export function ChannelSetup(arg0) {
  const obj = shared;
  const illustrationSource = _mod9323.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_21004");
    },
    darker() {
      return require("module_21005");
    },
    light() {
      return require("module_21006");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_21004");
    },
    darker() {
      return require("module_21005");
    },
    light() {
      return require("module_21006");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}