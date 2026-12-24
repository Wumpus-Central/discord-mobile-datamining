// === Module 14062: NoMutualFriends ===

// Module 14062 (NoMutualFriends)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6121 */;
import _mod9440 from "module_9440" /* 9440 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/NoMutualFriends.tsx");

export function getNoMutualFriendsSource(theme) {
  return _mod9440.getIllustrationSource(theme, {
    dark() {
      return require("module_14063");
    },
    darker() {
      return require("module_14064");
    },
    light() {
      return require("module_14065");
    }
  });
}
export function useNoMutualFriendsSource() {
  const obj = shared;
  return _mod9440.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14063");
    },
    darker() {
      return require("module_14064");
    },
    light() {
      return require("module_14065");
    }
  });
}
export function NoMutualFriends(arg0) {
  const obj = shared;
  const illustrationSource = _mod9440.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14063");
    },
    darker() {
      return require("module_14064");
    },
    light() {
      return require("module_14065");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_14063");
    },
    darker() {
      return require("module_14064");
    },
    light() {
      return require("module_14065");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}