// === Module 14057: NoMutualServers ===

// Module 14057 (NoMutualServers)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6121 */;
import _mod9440 from "module_9440" /* 9440 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/NoMutualServers.tsx");

export function getNoMutualServersSource(theme) {
  return _mod9440.getIllustrationSource(theme, {
    dark() {
      return require("module_14058");
    },
    darker() {
      return require("module_14059");
    },
    light() {
      return require("module_14060");
    }
  });
}
export function useNoMutualServersSource() {
  const obj = shared;
  return _mod9440.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14058");
    },
    darker() {
      return require("module_14059");
    },
    light() {
      return require("module_14060");
    }
  });
}
export function NoMutualServers(arg0) {
  const obj = shared;
  const illustrationSource = _mod9440.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14058");
    },
    darker() {
      return require("module_14059");
    },
    light() {
      return require("module_14060");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_14058");
    },
    darker() {
      return require("module_14059");
    },
    light() {
      return require("module_14060");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}