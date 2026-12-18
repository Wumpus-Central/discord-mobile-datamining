// === Module 15432: GuildSubscriptionRemoval ===

// Module 15432 (GuildSubscriptionRemoval)
import shared from "shared" /* 5334 */;
import FastImageDefault from "FastImage" /* 6051 */;
import _mod9349 from "module_9349" /* 9349 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/GuildSubscriptionRemoval.tsx");

export function getGuildSubscriptionRemovalSource(theme) {
  return _mod9349.getIllustrationSource(theme, {
    dark() {
      return require("module_15433");
    },
    darker() {
      return require("module_15434");
    },
    light() {
      return require("module_15435");
    }
  });
}
export function useGuildSubscriptionRemovalSource() {
  const obj = shared;
  return _mod9349.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_15433");
    },
    darker() {
      return require("module_15434");
    },
    light() {
      return require("module_15435");
    }
  });
}
export function GuildSubscriptionRemoval(arg0) {
  const obj = shared;
  const illustrationSource = _mod9349.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_15433");
    },
    darker() {
      return require("module_15434");
    },
    light() {
      return require("module_15435");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_15433");
    },
    darker() {
      return require("module_15434");
    },
    light() {
      return require("module_15435");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}