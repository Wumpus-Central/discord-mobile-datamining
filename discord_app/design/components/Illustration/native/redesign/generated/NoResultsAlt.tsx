// === Module 9243: NoResultsAlt ===

// Module 9243 (NoResultsAlt)
import shared from "shared" /* 5251 */;
import FastImageDefault from "FastImage" /* 5958 */;
import _mod9244 from "module_9244" /* 9244 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/NoResultsAlt.tsx");

export function getNoResultsAltSource(theme) {
  return _mod9244.getIllustrationSource(theme, {
    dark() {
      return require("module_9245");
    },
    darker() {
      return require("module_9246");
    },
    light() {
      return require("module_7425");
    }
  });
}
export function useNoResultsAltSource() {
  const obj = shared;
  return _mod9244.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_9245");
    },
    darker() {
      return require("module_9246");
    },
    light() {
      return require("module_7425");
    }
  });
}
export function NoResultsAlt(arg0) {
  const obj = shared;
  const illustrationSource = _mod9244.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_9245");
    },
    darker() {
      return require("module_9246");
    },
    light() {
      return require("module_7425");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_9245");
    },
    darker() {
      return require("module_9246");
    },
    light() {
      return require("module_7425");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}