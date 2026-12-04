// === Module 9194: NoResultsAlt ===

// Module 9194 (NoResultsAlt)
import shared from "shared" /* 5225 */;
import FastImageDefault from "FastImage" /* 5930 */;
import _mod9195 from "module_9195" /* 9195 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/NoResultsAlt.tsx");

export function getNoResultsAltSource(theme) {
  return _mod9195.getIllustrationSource(theme, {
    dark() {
      return require("module_9196");
    },
    darker() {
      return require("module_9197");
    },
    light() {
      return require("module_7394");
    }
  });
}
export function useNoResultsAltSource() {
  const obj = shared;
  return _mod9195.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_9196");
    },
    darker() {
      return require("module_9197");
    },
    light() {
      return require("module_7394");
    }
  });
}
export function NoResultsAlt(arg0) {
  const obj = shared;
  const illustrationSource = _mod9195.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_9196");
    },
    darker() {
      return require("module_9197");
    },
    light() {
      return require("module_7394");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_9196");
    },
    darker() {
      return require("module_9197");
    },
    light() {
      return require("module_7394");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}