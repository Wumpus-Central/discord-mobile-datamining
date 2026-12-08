// === Module 15168: GuildSubscriptionRemoval ===

// Module 15168 (GuildSubscriptionRemoval)
import shared from "shared" /* 5196 */;
import FastImageDefault from "FastImage" /* 5907 */;
import _mod9176 from "module_9176" /* 9176 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/GuildSubscriptionRemoval.tsx");

export function getGuildSubscriptionRemovalSource(theme) {
  return _mod9176.getIllustrationSource(theme, {
    dark() {
      return require("module_15169");
    },
    darker() {
      return require("module_15170");
    },
    light() {
      return require("module_15171");
    }
  });
}
export function useGuildSubscriptionRemovalSource() {
  const obj = shared;
  return _mod9176.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_15169");
    },
    darker() {
      return require("module_15170");
    },
    light() {
      return require("module_15171");
    }
  });
}
export function GuildSubscriptionRemoval(arg0) {
  const obj = shared;
  const illustrationSource = _mod9176.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_15169");
    },
    darker() {
      return require("module_15170");
    },
    light() {
      return require("module_15171");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_15169");
    },
    darker() {
      return require("module_15170");
    },
    light() {
      return require("module_15171");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}