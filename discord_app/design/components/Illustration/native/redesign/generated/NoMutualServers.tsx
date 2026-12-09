// === Module 13563: NoMutualServers ===

// Module 13563 (NoMutualServers)
import shared from "shared" /* 5211 */;
import FastImageDefault from "FastImage" /* 5921 */;
import _mod9192 from "module_9192" /* 9192 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/NoMutualServers.tsx");

export function getNoMutualServersSource(theme) {
  return _mod9192.getIllustrationSource(theme, {
    dark() {
      return require("module_13564");
    },
    darker() {
      return require("module_13565");
    },
    light() {
      return require("module_13566");
    }
  });
}
export function useNoMutualServersSource() {
  const obj = shared;
  return _mod9192.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_13564");
    },
    darker() {
      return require("module_13565");
    },
    light() {
      return require("module_13566");
    }
  });
}
export function NoMutualServers(arg0) {
  const obj = shared;
  const illustrationSource = _mod9192.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_13564");
    },
    darker() {
      return require("module_13565");
    },
    light() {
      return require("module_13566");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_13564");
    },
    darker() {
      return require("module_13565");
    },
    light() {
      return require("module_13566");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}