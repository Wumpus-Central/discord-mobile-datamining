// === Module 11255: SearchEmpty ===

// Module 11255 (SearchEmpty)
import shared from "shared" /* 5334 */;
import FastImageDefault from "FastImage" /* 6051 */;
import _mod9349 from "module_9349" /* 9349 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/SearchEmpty.tsx");

export function getSearchEmptySource(theme) {
  return _mod9349.getIllustrationSource(theme, {
    dark() {
      return require("module_11256");
    },
    darker() {
      return require("module_11257");
    },
    light() {
      return require("module_11258");
    }
  });
}
export function useSearchEmptySource() {
  const obj = shared;
  return _mod9349.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11256");
    },
    darker() {
      return require("module_11257");
    },
    light() {
      return require("module_11258");
    }
  });
}
export function SearchEmpty(arg0) {
  const obj = shared;
  const illustrationSource = _mod9349.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_11256");
    },
    darker() {
      return require("module_11257");
    },
    light() {
      return require("module_11258");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_11256");
    },
    darker() {
      return require("module_11257");
    },
    light() {
      return require("module_11258");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}