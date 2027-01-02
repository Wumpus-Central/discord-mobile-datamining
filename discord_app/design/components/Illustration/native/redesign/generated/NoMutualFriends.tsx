// === Module 14257: NoMutualFriends ===

// Module 14257 (NoMutualFriends)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6122 */;
import _mod9442 from "module_9442" /* 9442 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/NoMutualFriends.tsx");

export function getNoMutualFriendsSource(theme) {
  return _mod9442.getIllustrationSource(theme, {
    dark() {
      return require("module_14258");
    },
    darker() {
      return require("module_14259");
    },
    light() {
      return require("module_14260");
    }
  });
}
export function useNoMutualFriendsSource() {
  const obj = shared;
  return _mod9442.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14258");
    },
    darker() {
      return require("module_14259");
    },
    light() {
      return require("module_14260");
    }
  });
}
export function NoMutualFriends(arg0) {
  const obj = shared;
  const illustrationSource = _mod9442.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14258");
    },
    darker() {
      return require("module_14259");
    },
    light() {
      return require("module_14260");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_14258");
    },
    darker() {
      return require("module_14259");
    },
    light() {
      return require("module_14260");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}