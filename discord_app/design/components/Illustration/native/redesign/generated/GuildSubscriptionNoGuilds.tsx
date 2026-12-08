// === Module 14103: GuildSubscriptionNoGuilds ===

// Module 14103 (GuildSubscriptionNoGuilds)
import shared from "shared" /* 5196 */;
import FastImageDefault from "FastImage" /* 5907 */;
import _mod9176 from "module_9176" /* 9176 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/GuildSubscriptionNoGuilds.tsx");

export function getGuildSubscriptionNoGuildsSource(theme) {
  return _mod9176.getIllustrationSource(theme, {
    dark() {
      return require("module_14104");
    },
    darker() {
      return require("module_14105");
    },
    light() {
      return require("module_14106");
    }
  });
}
export function useGuildSubscriptionNoGuildsSource() {
  const obj = shared;
  return _mod9176.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14104");
    },
    darker() {
      return require("module_14105");
    },
    light() {
      return require("module_14106");
    }
  });
}
export function GuildSubscriptionNoGuilds(arg0) {
  const obj = shared;
  const illustrationSource = _mod9176.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14104");
    },
    darker() {
      return require("module_14105");
    },
    light() {
      return require("module_14106");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_14104");
    },
    darker() {
      return require("module_14105");
    },
    light() {
      return require("module_14106");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}