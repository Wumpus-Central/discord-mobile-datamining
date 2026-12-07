// === Module 13535: NoMutualFriends ===

// Module 13535 (NoMutualFriends)
import shared from "shared" /* 5193 */;
import FastImageDefault from "FastImage" /* 5904 */;
import _mod9168 from "module_9168" /* 9168 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/NoMutualFriends.tsx");

export function getNoMutualFriendsSource(theme) {
  return _mod9168.getIllustrationSource(theme, {
    dark() {
      return require("module_13536");
    },
    darker() {
      return require("module_13537");
    },
    light() {
      return require("module_13538");
    }
  });
}
export function useNoMutualFriendsSource() {
  const obj = shared;
  return _mod9168.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_13536");
    },
    darker() {
      return require("module_13537");
    },
    light() {
      return require("module_13538");
    }
  });
}
export function NoMutualFriends(arg0) {
  const obj = shared;
  const illustrationSource = _mod9168.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_13536");
    },
    darker() {
      return require("module_13537");
    },
    light() {
      return require("module_13538");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_13536");
    },
    darker() {
      return require("module_13537");
    },
    light() {
      return require("module_13538");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}