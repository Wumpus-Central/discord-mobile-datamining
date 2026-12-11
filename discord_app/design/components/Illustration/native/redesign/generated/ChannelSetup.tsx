// === Module 20777: ChannelSetup ===

// Module 20777 (ChannelSetup)
import shared from "shared" /* 5249 */;
import FastImageDefault from "FastImage" /* 5958 */;
import _mod9239 from "module_9239" /* 9239 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/ChannelSetup.tsx");

export function getChannelSetupSource(theme) {
  return _mod9239.getIllustrationSource(theme, {
    dark() {
      return require("module_20778");
    },
    darker() {
      return require("module_20779");
    },
    light() {
      return require("module_20780");
    }
  });
}
export function useChannelSetupSource() {
  const obj = shared;
  return _mod9239.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20778");
    },
    darker() {
      return require("module_20779");
    },
    light() {
      return require("module_20780");
    }
  });
}
export function ChannelSetup(arg0) {
  const obj = shared;
  const illustrationSource = _mod9239.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20778");
    },
    darker() {
      return require("module_20779");
    },
    light() {
      return require("module_20780");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_20778");
    },
    darker() {
      return require("module_20779");
    },
    light() {
      return require("module_20780");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}