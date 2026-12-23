// === Module 21181: ChannelSetup ===

// Module 21181 (ChannelSetup)
import shared from "shared" /* 5403 */;
import FastImageDefault from "FastImage" /* 6119 */;
import _mod9435 from "module_9435" /* 9435 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/ChannelSetup.tsx");

export function getChannelSetupSource(theme) {
  return _mod9435.getIllustrationSource(theme, {
    dark() {
      return require("module_21182");
    },
    darker() {
      return require("module_21183");
    },
    light() {
      return require("module_21184");
    }
  });
}
export function useChannelSetupSource() {
  const obj = shared;
  return _mod9435.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_21182");
    },
    darker() {
      return require("module_21183");
    },
    light() {
      return require("module_21184");
    }
  });
}
export function ChannelSetup(arg0) {
  const obj = shared;
  const illustrationSource = _mod9435.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_21182");
    },
    darker() {
      return require("module_21183");
    },
    light() {
      return require("module_21184");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_21182");
    },
    darker() {
      return require("module_21183");
    },
    light() {
      return require("module_21184");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}