// === Module 15041: GuildSubscriptionRemoval ===

// Module 15041 (GuildSubscriptionRemoval)
import shared from "shared" /* 5225 */;
import FastImageDefault from "FastImage" /* 5930 */;
import _mod9194 from "module_9194" /* 9194 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/GuildSubscriptionRemoval.tsx");

export function getGuildSubscriptionRemovalSource(theme) {
  return _mod9194.getIllustrationSource(theme, {
    dark() {
      return require("module_15042");
    },
    darker() {
      return require("module_15043");
    },
    light() {
      return require("module_15044");
    }
  });
}
export function useGuildSubscriptionRemovalSource() {
  const obj = shared;
  return _mod9194.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_15042");
    },
    darker() {
      return require("module_15043");
    },
    light() {
      return require("module_15044");
    }
  });
}
export function GuildSubscriptionRemoval(arg0) {
  const obj = shared;
  const illustrationSource = _mod9194.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_15042");
    },
    darker() {
      return require("module_15043");
    },
    light() {
      return require("module_15044");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_15042");
    },
    darker() {
      return require("module_15043");
    },
    light() {
      return require("module_15044");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}