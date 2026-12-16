// === Module 20967: InviteEmpty ===

// Module 20967 (InviteEmpty)
import shared from "shared" /* 5317 */;
import FastImageDefault from "FastImage" /* 6027 */;
import _mod9321 from "module_9321" /* 9321 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/InviteEmpty.tsx");

export function getInviteEmptySource(theme) {
  return _mod9321.getIllustrationSource(theme, {
    dark() {
      return require("module_10875");
    },
    darker() {
      return require("module_20968");
    },
    light() {
      return require("module_10874");
    }
  });
}
export function useInviteEmptySource() {
  const obj = shared;
  return _mod9321.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_10875");
    },
    darker() {
      return require("module_20968");
    },
    light() {
      return require("module_10874");
    }
  });
}
export function InviteEmpty(arg0) {
  const obj = shared;
  const illustrationSource = _mod9321.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_10875");
    },
    darker() {
      return require("module_20968");
    },
    light() {
      return require("module_10874");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_10875");
    },
    darker() {
      return require("module_20968");
    },
    light() {
      return require("module_10874");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}