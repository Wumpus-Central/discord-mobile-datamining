// === Module 9175: NoResultsAlt ===

// Module 9175 (NoResultsAlt)
import shared from "shared" /* 5196 */;
import FastImageDefault from "FastImage" /* 5907 */;
import _mod9176 from "module_9176" /* 9176 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/NoResultsAlt.tsx");

export function getNoResultsAltSource(theme) {
  return _mod9176.getIllustrationSource(theme, {
    dark() {
      return require("module_9177");
    },
    darker() {
      return require("module_9178");
    },
    light() {
      return require("module_7371");
    }
  });
}
export function useNoResultsAltSource() {
  const obj = shared;
  return _mod9176.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_9177");
    },
    darker() {
      return require("module_9178");
    },
    light() {
      return require("module_7371");
    }
  });
}
export function NoResultsAlt(arg0) {
  const obj = shared;
  const illustrationSource = _mod9176.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_9177");
    },
    darker() {
      return require("module_9178");
    },
    light() {
      return require("module_7371");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_9177");
    },
    darker() {
      return require("module_9178");
    },
    light() {
      return require("module_7371");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}