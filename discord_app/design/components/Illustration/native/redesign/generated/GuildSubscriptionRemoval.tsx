// === Module 15792: GuildSubscriptionRemoval ===

// Module 15792 (GuildSubscriptionRemoval)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6122 */;
import _mod9439 from "module_9439" /* 9439 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/GuildSubscriptionRemoval.tsx");

export function getGuildSubscriptionRemovalSource(theme) {
  return _mod9439.getIllustrationSource(theme, {
    dark() {
      return require("module_15793");
    },
    darker() {
      return require("module_15794");
    },
    light() {
      return require("module_15795");
    }
  });
}
export function useGuildSubscriptionRemovalSource() {
  const obj = shared;
  return _mod9439.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_15793");
    },
    darker() {
      return require("module_15794");
    },
    light() {
      return require("module_15795");
    }
  });
}
export function GuildSubscriptionRemoval(arg0) {
  const obj = shared;
  const illustrationSource = _mod9439.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_15793");
    },
    darker() {
      return require("module_15794");
    },
    light() {
      return require("module_15795");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_15793");
    },
    darker() {
      return require("module_15794");
    },
    light() {
      return require("module_15795");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}