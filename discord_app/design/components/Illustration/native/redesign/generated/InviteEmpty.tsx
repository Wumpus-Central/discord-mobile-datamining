// === Module 21150: InviteEmpty ===

// Module 21150 (InviteEmpty)
import shared from "shared" /* 5403 */;
import FastImageDefault from "FastImage" /* 6119 */;
import _mod9435 from "module_9435" /* 9435 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/InviteEmpty.tsx");

export function getInviteEmptySource(theme) {
  return _mod9435.getIllustrationSource(theme, {
    dark() {
      return require("module_10992");
    },
    darker() {
      return require("module_21151");
    },
    light() {
      return require("module_10991");
    }
  });
}
export function useInviteEmptySource() {
  const obj = shared;
  return _mod9435.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_10992");
    },
    darker() {
      return require("module_21151");
    },
    light() {
      return require("module_10991");
    }
  });
}
export function InviteEmpty(arg0) {
  const obj = shared;
  const illustrationSource = _mod9435.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_10992");
    },
    darker() {
      return require("module_21151");
    },
    light() {
      return require("module_10991");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_10992");
    },
    darker() {
      return require("module_21151");
    },
    light() {
      return require("module_10991");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}