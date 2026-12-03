// === Module 13365: NoMutualFriends ===

// Module 13365 (NoMutualFriends)
import shared from "shared" /* 5161 */;
import FastImageDefault from "FastImage" /* 5866 */;
import _mod9131 from "module_9131" /* 9131 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/NoMutualFriends.tsx");

export function getNoMutualFriendsSource(theme) {
  return _mod9131.getIllustrationSource(theme, {
    dark() {
      return require("module_13366");
    },
    darker() {
      return require("module_13367");
    },
    light() {
      return require("module_13368");
    }
  });
}
export function useNoMutualFriendsSource() {
  const obj = shared;
  return _mod9131.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_13366");
    },
    darker() {
      return require("module_13367");
    },
    light() {
      return require("module_13368");
    }
  });
}
export function NoMutualFriends(arg0) {
  const obj = shared;
  const illustrationSource = _mod9131.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_13366");
    },
    darker() {
      return require("module_13367");
    },
    light() {
      return require("module_13368");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_13366");
    },
    darker() {
      return require("module_13367");
    },
    light() {
      return require("module_13368");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}