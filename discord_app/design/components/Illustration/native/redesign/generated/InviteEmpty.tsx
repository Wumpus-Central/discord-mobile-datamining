// === Module 20794: InviteEmpty ===

// Module 20794 (InviteEmpty)
import shared from "shared" /* 5251 */;
import FastImageDefault from "FastImage" /* 5958 */;
import _mod9244 from "module_9244" /* 9244 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/InviteEmpty.tsx");

export function getInviteEmptySource(theme) {
  return _mod9244.getIllustrationSource(theme, {
    dark() {
      return require("module_10798");
    },
    darker() {
      return require("module_20795");
    },
    light() {
      return require("module_10797");
    }
  });
}
export function useInviteEmptySource() {
  const obj = shared;
  return _mod9244.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_10798");
    },
    darker() {
      return require("module_20795");
    },
    light() {
      return require("module_10797");
    }
  });
}
export function InviteEmpty(arg0) {
  const obj = shared;
  const illustrationSource = _mod9244.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_10798");
    },
    darker() {
      return require("module_20795");
    },
    light() {
      return require("module_10797");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_10798");
    },
    darker() {
      return require("module_20795");
    },
    light() {
      return require("module_10797");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}