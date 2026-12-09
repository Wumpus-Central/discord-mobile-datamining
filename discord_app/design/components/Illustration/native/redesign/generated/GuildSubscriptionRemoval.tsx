// === Module 15193: GuildSubscriptionRemoval ===

// Module 15193 (GuildSubscriptionRemoval)
import shared from "shared" /* 5211 */;
import FastImageDefault from "FastImage" /* 5921 */;
import _mod9192 from "module_9192" /* 9192 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/GuildSubscriptionRemoval.tsx");

export function getGuildSubscriptionRemovalSource(theme) {
  return _mod9192.getIllustrationSource(theme, {
    dark() {
      return require("module_15194");
    },
    darker() {
      return require("module_15195");
    },
    light() {
      return require("module_15196");
    }
  });
}
export function useGuildSubscriptionRemovalSource() {
  const obj = shared;
  return _mod9192.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_15194");
    },
    darker() {
      return require("module_15195");
    },
    light() {
      return require("module_15196");
    }
  });
}
export function GuildSubscriptionRemoval(arg0) {
  const obj = shared;
  const illustrationSource = _mod9192.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_15194");
    },
    darker() {
      return require("module_15195");
    },
    light() {
      return require("module_15196");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_15194");
    },
    darker() {
      return require("module_15195");
    },
    light() {
      return require("module_15196");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}