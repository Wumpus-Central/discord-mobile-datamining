// === Module 14609: GuildSubscriptionNoGuilds ===

// Module 14609 (GuildSubscriptionNoGuilds)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6121 */;
import _mod9441 from "module_9441" /* 9441 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/GuildSubscriptionNoGuilds.tsx");

export function getGuildSubscriptionNoGuildsSource(theme) {
  return _mod9441.getIllustrationSource(theme, {
    dark() {
      return require("module_14610");
    },
    darker() {
      return require("module_14611");
    },
    light() {
      return require("module_14612");
    }
  });
}
export function useGuildSubscriptionNoGuildsSource() {
  const obj = shared;
  return _mod9441.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14610");
    },
    darker() {
      return require("module_14611");
    },
    light() {
      return require("module_14612");
    }
  });
}
export function GuildSubscriptionNoGuilds(arg0) {
  const obj = shared;
  const illustrationSource = _mod9441.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14610");
    },
    darker() {
      return require("module_14611");
    },
    light() {
      return require("module_14612");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_14610");
    },
    darker() {
      return require("module_14611");
    },
    light() {
      return require("module_14612");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}