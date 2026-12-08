// === Module 10263: WhatYouLoseProfileTier1 ===

// Module 10263 (WhatYouLoseProfileTier1)
import shared from "shared" /* 5196 */;
import FastImageDefault from "FastImage" /* 5907 */;
import _mod9176 from "module_9176" /* 9176 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/WhatYouLoseProfileTier1.tsx");

export function getWhatYouLoseProfileTier1Source(theme) {
  return _mod9176.getIllustrationSource(theme, {
    dark() {
      return require("module_10264");
    },
    darker() {
      return require("module_10265");
    },
    light() {
      return require("module_10266");
    }
  });
}
export function useWhatYouLoseProfileTier1Source() {
  const obj = shared;
  return _mod9176.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_10264");
    },
    darker() {
      return require("module_10265");
    },
    light() {
      return require("module_10266");
    }
  });
}
export function WhatYouLoseProfileTier1(arg0) {
  const obj = shared;
  const illustrationSource = _mod9176.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_10264");
    },
    darker() {
      return require("module_10265");
    },
    light() {
      return require("module_10266");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_10264");
    },
    darker() {
      return require("module_10265");
    },
    light() {
      return require("module_10266");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}