// === Module 13724: NoMutualServers ===

// Module 13724 (NoMutualServers)
import shared from "shared" /* 5317 */;
import FastImageDefault from "FastImage" /* 6027 */;
import _mod9323 from "module_9323" /* 9323 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/NoMutualServers.tsx");

export function getNoMutualServersSource(theme) {
  return _mod9323.getIllustrationSource(theme, {
    dark() {
      return require("module_13725");
    },
    darker() {
      return require("module_13726");
    },
    light() {
      return require("module_13727");
    }
  });
}
export function useNoMutualServersSource() {
  const obj = shared;
  return _mod9323.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_13725");
    },
    darker() {
      return require("module_13726");
    },
    light() {
      return require("module_13727");
    }
  });
}
export function NoMutualServers(arg0) {
  const obj = shared;
  const illustrationSource = _mod9323.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_13725");
    },
    darker() {
      return require("module_13726");
    },
    light() {
      return require("module_13727");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_13725");
    },
    darker() {
      return require("module_13726");
    },
    light() {
      return require("module_13727");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}