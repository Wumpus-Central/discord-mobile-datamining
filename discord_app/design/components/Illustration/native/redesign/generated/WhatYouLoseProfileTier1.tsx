// === Module 10276: WhatYouLoseProfileTier1 ===

// Module 10276 (WhatYouLoseProfileTier1)
import shared from "shared" /* 5211 */;
import FastImageDefault from "FastImage" /* 5921 */;
import _mod9192 from "module_9192" /* 9192 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/WhatYouLoseProfileTier1.tsx");

export function getWhatYouLoseProfileTier1Source(theme) {
  return _mod9192.getIllustrationSource(theme, {
    dark() {
      return require("module_10277");
    },
    darker() {
      return require("module_10278");
    },
    light() {
      return require("module_10279");
    }
  });
}
export function useWhatYouLoseProfileTier1Source() {
  const obj = shared;
  return _mod9192.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_10277");
    },
    darker() {
      return require("module_10278");
    },
    light() {
      return require("module_10279");
    }
  });
}
export function WhatYouLoseProfileTier1(arg0) {
  const obj = shared;
  const illustrationSource = _mod9192.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_10277");
    },
    darker() {
      return require("module_10278");
    },
    light() {
      return require("module_10279");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_10277");
    },
    darker() {
      return require("module_10278");
    },
    light() {
      return require("module_10279");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}