// === Module 8567: NoResultsAlt ===

// Module 8567 (NoResultsAlt)
import shared from "shared" /* 5051 */;
import FastImageDefault from "FastImage" /* 5731 */;
import _mod8568 from "module_8568" /* 8568 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/NoResultsAlt.tsx");

export function getNoResultsAltSource(theme) {
  return _mod8568.getIllustrationSource(theme, {
    dark() {
      return require("module_8569");
    },
    darker() {
      return require("module_8570");
    },
    light() {
      return require("module_7411");
    }
  });
}
export function useNoResultsAltSource() {
  const obj = shared;
  return _mod8568.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_8569");
    },
    darker() {
      return require("module_8570");
    },
    light() {
      return require("module_7411");
    }
  });
}
export function NoResultsAlt(arg0) {
  const obj = shared;
  const illustrationSource = _mod8568.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_8569");
    },
    darker() {
      return require("module_8570");
    },
    light() {
      return require("module_7411");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_8569");
    },
    darker() {
      return require("module_8570");
    },
    light() {
      return require("module_7411");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}