// === Module 21168: InviteEmpty ===

// Module 21168 (InviteEmpty)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6121 */;
import _mod9440 from "module_9440" /* 9440 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/InviteEmpty.tsx");

export function getInviteEmptySource(theme) {
  return _mod9440.getIllustrationSource(theme, {
    dark() {
      return require("module_10997");
    },
    darker() {
      return require("module_21169");
    },
    light() {
      return require("module_10996");
    }
  });
}
export function useInviteEmptySource() {
  const obj = shared;
  return _mod9440.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_10997");
    },
    darker() {
      return require("module_21169");
    },
    light() {
      return require("module_10996");
    }
  });
}
export function InviteEmpty(arg0) {
  const obj = shared;
  const illustrationSource = _mod9440.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_10997");
    },
    darker() {
      return require("module_21169");
    },
    light() {
      return require("module_10996");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_10997");
    },
    darker() {
      return require("module_21169");
    },
    light() {
      return require("module_10996");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}