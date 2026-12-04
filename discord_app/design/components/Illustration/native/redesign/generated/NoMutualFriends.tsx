// === Module 13432: NoMutualFriends ===

// Module 13432 (NoMutualFriends)
import shared from "shared" /* 5225 */;
import FastImageDefault from "FastImage" /* 5930 */;
import _mod9195 from "module_9195" /* 9195 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/NoMutualFriends.tsx");

export function getNoMutualFriendsSource(theme) {
  return _mod9195.getIllustrationSource(theme, {
    dark() {
      return require("module_13433");
    },
    darker() {
      return require("module_13434");
    },
    light() {
      return require("module_13435");
    }
  });
}
export function useNoMutualFriendsSource() {
  const obj = shared;
  return _mod9195.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_13433");
    },
    darker() {
      return require("module_13434");
    },
    light() {
      return require("module_13435");
    }
  });
}
export function NoMutualFriends(arg0) {
  const obj = shared;
  const illustrationSource = _mod9195.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_13433");
    },
    darker() {
      return require("module_13434");
    },
    light() {
      return require("module_13435");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_13433");
    },
    darker() {
      return require("module_13434");
    },
    light() {
      return require("module_13435");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}