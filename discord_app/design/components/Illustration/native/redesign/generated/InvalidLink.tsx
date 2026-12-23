// === Module 12751: InvalidLink ===

// Module 12751 (InvalidLink)
import shared from "shared" /* 5403 */;
import FastImageDefault from "FastImage" /* 6119 */;
import _mod9435 from "module_9435" /* 9435 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/InvalidLink.tsx");

export function getInvalidLinkSource(theme) {
  return _mod9435.getIllustrationSource(theme, {
    dark() {
      return require("module_12297");
    },
    darker() {
      return require("module_12752");
    },
    light() {
      return require("module_12298");
    }
  });
}
export function useInvalidLinkSource() {
  const obj = shared;
  return _mod9435.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12297");
    },
    darker() {
      return require("module_12752");
    },
    light() {
      return require("module_12298");
    }
  });
}
export function InvalidLink(arg0) {
  const obj = shared;
  const illustrationSource = _mod9435.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_12297");
    },
    darker() {
      return require("module_12752");
    },
    light() {
      return require("module_12298");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_12297");
    },
    darker() {
      return require("module_12752");
    },
    light() {
      return require("module_12298");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}