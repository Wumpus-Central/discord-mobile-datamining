// === Module 15628: GuildSubscriptionRemoval ===

// Module 15628 (GuildSubscriptionRemoval)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6121 */;
import _mod9440 from "module_9440" /* 9440 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/GuildSubscriptionRemoval.tsx");

export function getGuildSubscriptionRemovalSource(theme) {
  return _mod9440.getIllustrationSource(theme, {
    dark() {
      return require("module_15629");
    },
    darker() {
      return require("module_15630");
    },
    light() {
      return require("module_15631");
    }
  });
}
export function useGuildSubscriptionRemovalSource() {
  const obj = shared;
  return _mod9440.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_15629");
    },
    darker() {
      return require("module_15630");
    },
    light() {
      return require("module_15631");
    }
  });
}
export function GuildSubscriptionRemoval(arg0) {
  const obj = shared;
  const illustrationSource = _mod9440.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_15629");
    },
    darker() {
      return require("module_15630");
    },
    light() {
      return require("module_15631");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_15629");
    },
    darker() {
      return require("module_15630");
    },
    light() {
      return require("module_15631");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}