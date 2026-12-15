// === Module 13715: NoMutualServers ===

// Module 13715 (NoMutualServers)
import shared from "shared" /* 5314 */;
import FastImageDefault from "FastImage" /* 6022 */;
import _mod9315 from "module_9315" /* 9315 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/NoMutualServers.tsx");

export function getNoMutualServersSource(theme) {
  return _mod9315.getIllustrationSource(theme, {
    dark() {
      return require("module_13716");
    },
    darker() {
      return require("module_13717");
    },
    light() {
      return require("module_13718");
    }
  });
}
export function useNoMutualServersSource() {
  const obj = shared;
  return _mod9315.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_13716");
    },
    darker() {
      return require("module_13717");
    },
    light() {
      return require("module_13718");
    }
  });
}
export function NoMutualServers(arg0) {
  const obj = shared;
  const illustrationSource = _mod9315.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_13716");
    },
    darker() {
      return require("module_13717");
    },
    light() {
      return require("module_13718");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_13716");
    },
    darker() {
      return require("module_13717");
    },
    light() {
      return require("module_13718");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}