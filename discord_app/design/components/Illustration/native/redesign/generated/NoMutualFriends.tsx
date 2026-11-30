// === Module 13616: NoMutualFriends ===

// Module 13616 (NoMutualFriends)
import shared from "shared" /* 5051 */;
import FastImageDefault from "FastImage" /* 5731 */;
import _mod8568 from "module_8568" /* 8568 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/NoMutualFriends.tsx");

export function getNoMutualFriendsSource(theme) {
  return _mod8568.getIllustrationSource(theme, {
    dark() {
      return require("module_13617");
    },
    darker() {
      return require("module_13618");
    },
    light() {
      return require("module_13619");
    }
  });
}
export function useNoMutualFriendsSource() {
  const obj = shared;
  return _mod8568.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_13617");
    },
    darker() {
      return require("module_13618");
    },
    light() {
      return require("module_13619");
    }
  });
}
export function NoMutualFriends(arg0) {
  const obj = shared;
  const illustrationSource = _mod8568.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_13617");
    },
    darker() {
      return require("module_13618");
    },
    light() {
      return require("module_13619");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_13617");
    },
    darker() {
      return require("module_13618");
    },
    light() {
      return require("module_13619");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}