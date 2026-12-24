// === Module 14605: GuildSubscriptionNoGuilds ===

// Module 14605 (GuildSubscriptionNoGuilds)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6121 */;
import _mod9440 from "module_9440" /* 9440 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/GuildSubscriptionNoGuilds.tsx");

export function getGuildSubscriptionNoGuildsSource(theme) {
  return _mod9440.getIllustrationSource(theme, {
    dark() {
      return require("module_14606");
    },
    darker() {
      return require("module_14607");
    },
    light() {
      return require("module_14608");
    }
  });
}
export function useGuildSubscriptionNoGuildsSource() {
  const obj = shared;
  return _mod9440.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14606");
    },
    darker() {
      return require("module_14607");
    },
    light() {
      return require("module_14608");
    }
  });
}
export function GuildSubscriptionNoGuilds(arg0) {
  const obj = shared;
  const illustrationSource = _mod9440.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14606");
    },
    darker() {
      return require("module_14607");
    },
    light() {
      return require("module_14608");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_14606");
    },
    darker() {
      return require("module_14607");
    },
    light() {
      return require("module_14608");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}