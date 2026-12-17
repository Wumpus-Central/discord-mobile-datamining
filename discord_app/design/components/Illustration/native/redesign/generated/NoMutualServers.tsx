// === Module 13790: NoMutualServers ===

// Module 13790 (NoMutualServers)
import shared from "shared" /* 5322 */;
import FastImageDefault from "FastImage" /* 6042 */;
import _mod9333 from "module_9333" /* 9333 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/NoMutualServers.tsx");

export function getNoMutualServersSource(theme) {
  return _mod9333.getIllustrationSource(theme, {
    dark() {
      return require("module_13791");
    },
    darker() {
      return require("module_13792");
    },
    light() {
      return require("module_13793");
    }
  });
}
export function useNoMutualServersSource() {
  const obj = shared;
  return _mod9333.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_13791");
    },
    darker() {
      return require("module_13792");
    },
    light() {
      return require("module_13793");
    }
  });
}
export function NoMutualServers(arg0) {
  const obj = shared;
  const illustrationSource = _mod9333.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_13791");
    },
    darker() {
      return require("module_13792");
    },
    light() {
      return require("module_13793");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_13791");
    },
    darker() {
      return require("module_13792");
    },
    light() {
      return require("module_13793");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}