// === Module 10960: SearchEmpty ===

// Module 10960 (SearchEmpty)
import shared from "shared" /* 5225 */;
import FastImageDefault from "FastImage" /* 5930 */;
import _mod9194 from "module_9194" /* 9194 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/SearchEmpty.tsx");

export function getSearchEmptySource(theme) {
  return _mod9194.getIllustrationSource(theme, {
    dark() {
      return require("module_10961");
    },
    darker() {
      return require("module_10962");
    },
    light() {
      return require("module_10963");
    }
  });
}
export function useSearchEmptySource() {
  const obj = shared;
  return _mod9194.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_10961");
    },
    darker() {
      return require("module_10962");
    },
    light() {
      return require("module_10963");
    }
  });
}
export function SearchEmpty(arg0) {
  const obj = shared;
  const illustrationSource = _mod9194.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_10961");
    },
    darker() {
      return require("module_10962");
    },
    light() {
      return require("module_10963");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_10961");
    },
    darker() {
      return require("module_10962");
    },
    light() {
      return require("module_10963");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}